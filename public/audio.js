export const AUDIO_THRESHOLDS = Object.freeze({
    minRms: 0.008,       // Pluck threshold used to detect a fresh attack.
    chordMinRms: 0.0045, // Keep soft phone pickups usable while ignoring near-silence.
    pitchMinRms: 0.0035, // Quiet treble strings can be much softer; YIN confidence still rejects unpitched noise.
    pitchConfidence: 0.16,
    chordMatch: 0.70,    // Slightly more tolerant of phone microphone frequency response.
    noteFloor: 0.20,     // A chord needs at least two audible template pitch classes.
    chordFrames: 4,      // Confirm stable agreement in about 100 ms.
    centsTolerance: 32,
    pluckAttackRatio: 1.3 // A fresh pluck can retrigger an identical pitch without counting ring-out frames.
});

const WINDOW_SIZE = 8192;

export class MicrophoneEngine {
    constructor() { this.stream = null; this.context = null; this.analyser = null; this.source = null; this.samples = null; this.spectrum = null; this.lastRms = 0; }
    async start() {
        if (!navigator.mediaDevices?.getUserMedia) throw new Error('Микрофон доступен только в защищённом контексте HTTPS.');
        this.stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } });
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (!AudioContextClass) throw new Error('Браузер не поддерживает аудиоанализ.');
        this.context = new AudioContextClass(); await this.context.resume();
        this.analyser = this.context.createAnalyser(); this.analyser.fftSize = WINDOW_SIZE; this.analyser.smoothingTimeConstant = 0;
        this.samples = new Float32Array(WINDOW_SIZE); this.spectrum = new Float32Array(this.analyser.frequencyBinCount);
        this.source = this.context.createMediaStreamSource(this.stream); this.source.connect(this.analyser);
        return this;
    }
    read() {
        if (!this.analyser) return null;
        this.analyser.getFloatTimeDomainData(this.samples); this.analyser.getFloatFrequencyData(this.spectrum);
        const rms = Math.sqrt(this.samples.reduce((sum, value) => sum + value * value, 0) / this.samples.length);
        const attack = rms >= AUDIO_THRESHOLDS.minRms && rms >= this.lastRms * AUDIO_THRESHOLDS.pluckAttackRatio;
        this.lastRms = rms;
        return { samples: this.samples, spectrum: this.spectrum, sampleRate: this.context.sampleRate, rms, attack };
    }
    async stop() { this.source?.disconnect(); this.stream?.getTracks().forEach(track => track.stop()); if (this.context && this.context.state !== 'closed') await this.context.close(); this.stream = this.context = this.analyser = this.source = this.samples = this.spectrum = null; this.lastRms = 0; }
}

export function estimatePitch(samples, sampleRate) {
    let energy = 0; for (let i = 0; i < samples.length; i++) energy += samples[i] * samples[i];
    if (Math.sqrt(energy / samples.length) < AUDIO_THRESHOLDS.pitchMinRms) return { frequency: null, reason: 'quiet' };
    const minLag = Math.floor(sampleRate / 1000), maxLag = Math.min(Math.floor(sampleRate / 65), Math.floor(samples.length / 2));
    const difference = new Float64Array(maxLag + 1), normalized = new Float64Array(maxLag + 1); let running = 0;
    for (let lag = 1; lag <= maxLag; lag++) { let sum = 0; for (let i = 0; i < samples.length - lag; i += 2) { const d = samples[i] - samples[i + lag]; sum += d * d; } difference[lag] = sum; running += sum; normalized[lag] = running ? sum * lag / running : 1; }
    let best = -1; for (let lag = minLag; lag < maxLag; lag++) if (normalized[lag] < AUDIO_THRESHOLDS.pitchConfidence && normalized[lag] <= normalized[lag + 1]) { best = lag; break; }
    if (best < 0) { let value = Infinity; for (let lag = minLag; lag <= maxLag; lag++) if (normalized[lag] < value) { value = normalized[lag]; best = lag; } if (value > .35) return { frequency: null, reason: 'unclear' }; }
    const curvature = normalized[best - 1] - 2 * normalized[best] + normalized[best + 1];
    const adjustment = curvature ? .5 * (normalized[best - 1] - normalized[best + 1]) / curvature : 0;
    return { frequency: sampleRate / (best + Math.max(-1, Math.min(1, adjustment))), reason: null };
}

export function correctLessonOctave(samples, detectedFrequency, targetFrequency, sampleRate) {
    if (!targetFrequency || Math.abs(Math.abs(Math.log2(detectedFrequency / targetFrequency)) - 1) > 0.055) return detectedFrequency;
    const magnitudeAt = frequency => {
        const coefficient = 2 * Math.cos(2 * Math.PI * frequency / sampleRate);
        let previous = 0, previousPrevious = 0;
        for (let index = 0; index < samples.length; index++) { const current = samples[index] + coefficient * previous - previousPrevious; previousPrevious = previous; previous = current; }
        return Math.sqrt(Math.max(0, previous * previous + previousPrevious * previousPrevious - coefficient * previous * previousPrevious));
    };
    let targetFundamental = 0;
    for (let cents = -35; cents <= 35; cents += 10) targetFundamental = Math.max(targetFundamental, magnitudeAt(targetFrequency * 2 ** (cents / 1200)));
    return targetFundamental > magnitudeAt(detectedFrequency) * 0.035 ? targetFrequency : detectedFrequency;
}

export function buildChromagram(spectrum, sampleRate) {
    const chroma = new Float64Array(12), binHz = sampleRate / (spectrum.length * 2);
    // Sum fundamental and partial energy; partials improve low-string detection.
    for (let midi = 36; midi <= 84; midi++) {
        const fundamental = 440 * 2 ** ((midi - 69) / 12); let energy = 0;
        for (let harmonic = 1; harmonic <= 4; harmonic++) {
            const bin = Math.round(fundamental * harmonic / binHz); if (bin <= 0 || bin >= spectrum.length) continue;
            const db = Math.max(-100, spectrum[bin]); energy += 10 ** (db / 10) / harmonic;
        }
        chroma[midi % 12] += energy;
    }
    const max = Math.max(...chroma); if (max) for (let i = 0; i < 12; i++) chroma[i] /= max;
    return chroma;
}

export function scoreChord(chroma, targetMidiNotes) {
    const pcs = [...new Set(targetMidiNotes.filter(Number.isFinite).map(n => ((Math.round(n) % 12) + 12) % 12))];
    if (pcs.length < 2) return { score: 0, activeNotes: 0 };
    const activeNotes = pcs.filter(pc => chroma[pc] >= AUDIO_THRESHOLDS.noteFloor).length;
    const dot = pcs.reduce((sum, pc) => sum + chroma[pc], 0);
    // Include non-target pitch energy in the norm so a partial overlap cannot
    // masquerade as a complete chord (for example Em scoring as C).
    const norm = Math.sqrt(Array.from(chroma).reduce((sum, value) => sum + value ** 2, 0));
    return { score: dot / (Math.sqrt(pcs.length) * Math.max(norm, 1e-9)), activeNotes };
}

export function centsFromNearest(midi, targetMidiNotes) {
    const targets = targetMidiNotes.filter(Number.isFinite).map(note => note + 12 * Math.round((midi - note) / 12));
    if (!targets.length) return Infinity;
    const nearest = targets.sort((a, b) => Math.abs(midi - a) - Math.abs(midi - b))[0];
    return (midi - nearest) * 100;
}

// Small namespaced bridge for the legacy classic-script training module.
window.GuitarAudioAPI = Object.freeze({ scoreChord, buildChromagram, centsFromNearest, thresholds: AUDIO_THRESHOLDS });
