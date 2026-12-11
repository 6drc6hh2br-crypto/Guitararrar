import { MicrophoneEngine, estimatePitch, correctLessonOctave, buildChromagram } from './audio.js?v=2026-12-11.17';
const tg = window.Telegram?.WebApp;

if (tg) {
    tg.ready();
    tg.expand();
    tg.setHeaderColor?.('#0a0a0f');
    tg.setBackgroundColor?.('#0a0a0f');
}

const songList = document.getElementById('songList');
const emptyState = document.getElementById('emptyState');
const search = document.getElementById('search');
const difficultyFilters = document.querySelectorAll('.difficulty-filter');
const selectedSong = document.getElementById('selectedSong');
const tuning = document.getElementById('tuning');
const tuningNote = document.getElementById('tuningNote');
const source = document.getElementById('source');
const micStatus = document.getElementById('micStatus');
const micToggle = document.getElementById('micToggle');
const stringTargets = document.getElementById('stringTargets');
const detectedNote = document.getElementById('detectedNote');
const centsReading = document.getElementById('centsReading');
const targetNote = document.getElementById('targetNote');
const meterNeedle = document.getElementById('meterNeedle');
const tuningDisplay = document.querySelector('.tuning-display');
const tunerRestartButton = document.getElementById('tunerRestartButton');
const autoTuneToggle = document.getElementById('autoTuneToggle');
const openGuideButton = document.getElementById('openGuideButton');
const openSyncGuideButton = document.getElementById('openSyncGuideButton');
const guideNav = document.getElementById('guideNav');
const guideBack = document.getElementById('guideBack');
const tunerBackButton = document.getElementById('tunerBackButton');
const guideAudio = document.getElementById('guideAudio');
const audioFile = document.getElementById('audioFile');
const audioFileName = document.getElementById('audioFileName');
const guideSectionSelect = document.getElementById('guideSectionSelect');
const guidePlayToggle = document.getElementById('guidePlayToggle');
const guideRestartButton = document.getElementById('guideRestartButton');
const guideSpeed = document.getElementById('guideSpeed');
const guidePlaybackState = document.getElementById('guidePlaybackState');
const guidePlayerHint = document.getElementById('guidePlayerHint');
const guideCueCountdown = document.getElementById('guideCueCountdown');
const guideNextIn = document.getElementById('guideNextIn');
const guideProgressLabel = document.getElementById('guideProgressLabel');
const guideSetupCard = document.getElementById('guideSetupCard');
const guideEditSetup = document.getElementById('guideEditSetup');
const guideStepItems = [...document.querySelectorAll('[data-guide-step]')];
const guideCoachTitle = document.getElementById('guideCoachTitle');
const guideTempo = document.getElementById('guideTempo');
const guideMeter = document.getElementById('guideMeter');
const guideBeatTrack = document.getElementById('guideBeatTrack');
const guideStrumPattern = document.getElementById('guideStrumPattern');
const guideStatus = document.getElementById('guideStatus');
const guideSongTitle = document.getElementById('guideSongTitle');
const guideSectionTitle = document.getElementById('guideSectionTitle');
const guideDescription = document.getElementById('guideDescription');
const guideSource = document.getElementById('guideSource');
const currentChord = document.getElementById('currentChord');
const nextChord = document.getElementById('nextChord');
const guideLiveInstruction = document.getElementById('guideLiveInstruction');
const guideMicToggle = document.getElementById('guideMicToggle');
const guideHeadphonesToggle = document.getElementById('guideHeadphonesToggle');
const guideDetectedNote = document.getElementById('guideDetectedNote');
const guidePitchStatus = document.getElementById('guidePitchStatus');
const guideScrubber = document.getElementById('guideScrubber');
const guideElapsed = document.getElementById('guideElapsed');
const guideDuration = document.getElementById('guideDuration');
const guideTimelineProgress = document.getElementById('guideTimelineProgress');
const guideTimelineMarkers = document.getElementById('guideTimelineMarkers');
const guideCalibration = document.getElementById('guideCalibration');
const guideCalibrationHint = document.getElementById('guideCalibrationHint');
const guideReviewSummary = document.getElementById('guideReviewSummary');
const guideReviewScore = document.getElementById('guideReviewScore');
const guideReviewCaption = document.getElementById('guideReviewCaption');
const guideReviewList = document.getElementById('guideReviewList');
const chordDiagram = document.getElementById('chordDiagram');
const chordSequence = document.getElementById('chordSequence');
const calibrateButton = document.getElementById('calibrateButton');
const markChordButton = document.getElementById('markChordButton');
const lessonSongTitle = document.getElementById('lessonSongTitle');
const lessonProgressText = document.getElementById('lessonProgressText');
const lessonProgressPercent = document.getElementById('lessonProgressPercent');
const lessonProgressBar = document.getElementById('lessonProgressBar');
const lessonTargetNote = document.getElementById('lessonTargetNote');
const lessonTargetPosition = document.getElementById('lessonTargetPosition');
const lessonDetectedNote = document.getElementById('lessonDetectedNote');
const lessonCentsReading = document.getElementById('lessonCentsReading');
const lessonMeterNeedle = document.getElementById('lessonMeterNeedle');
const lessonFrequencyLine = document.getElementById('lessonFrequencyLine');
const lessonFrequencyPath = document.getElementById('lessonFrequencyPath');
const lessonFrequencyHistory = [];
const lessonPitchReadout = document.querySelector('.lesson-pitch-readout');
const lessonChordName = document.getElementById('lessonChordName');
const lessonNextChordPreview = document.getElementById('lessonNextChordPreview');
const lessonStringProgress = document.getElementById('lessonStringProgress');
const lessonStatus = document.getElementById('lessonStatus');
const lessonMicToggle = document.getElementById('lessonMicToggle');
const lessonNextButton = document.getElementById('lessonNextButton');
const listenTargetButton = document.getElementById('listenTargetButton');
const listenChordButton = document.getElementById('listenChordButton');
const playLibraryChordButton = document.getElementById('playLibraryChordButton');
const chordPreviewStatus = document.getElementById('chordPreviewStatus');
const playLessonTrackButton = document.getElementById('playLessonTrackButton');
const livePracticeButton = document.getElementById('livePracticeButton');
const lessonCardEyebrow = document.getElementById('lessonCardEyebrow');
const lessonModeHint = document.getElementById('lessonModeHint');
const lessonSectionSelect = document.getElementById('lessonSectionSelect');
const tempoValue = document.getElementById('tempoValue');
const tempoSlider = document.getElementById('tempoSlider');
const tempoDown = document.getElementById('tempoDown');
const tempoUp = document.getElementById('tempoUp');
const metronomeToggle = document.getElementById('metronomeToggle');
const metronomeBeatLabel = document.getElementById('metronomeBeat');
const songSetupText = document.getElementById('songSetupText');
const tuningCheckProgress = document.getElementById('tuningCheckProgress');
const tuningCheckMeter = document.querySelector('#tuningCheckMeter i');
const tuningCheckStatus = document.getElementById('tuningCheckStatus');
const songCount = document.getElementById('songCount');
const referenceAControl = document.getElementById('referenceAControl');
const referenceASelect = document.getElementById('referenceASelect');
const lessonTempoSlider = document.getElementById('lessonTempoSlider');
const lessonTempoValue = document.getElementById('lessonTempoValue');
const lessonLivePlayback = document.getElementById('lessonLivePlayback');
const lessonPlaybackBar = document.getElementById('lessonPlaybackBar');
const lessonPlaybackChord = document.getElementById('lessonPlaybackChord');
const lessonPlaybackMeter = document.getElementById('lessonPlaybackMeter');
const recordPerformanceButton = document.getElementById('recordPerformanceButton');
const playPerformanceButton = document.getElementById('playPerformanceButton');
const performanceStatus = document.getElementById('performanceStatus');
const performanceAudio = document.getElementById('performanceAudio');
const performanceDialog = document.getElementById('performanceDialog');
const lessonBeatPips = [...document.querySelectorAll('#lessonBeatPips i')];
const NOTE_NAMES = ['C', 'C♯', 'D', 'D♯', 'E', 'F', 'F♯', 'G', 'G♯', 'A', 'A♯', 'B'];
const TUNER_NOTE_NAMES = ['До', 'До♯', 'Ре', 'Ре♯', 'Ми', 'Фа', 'Фа♯', 'Соль', 'Соль♯', 'Ля', 'Ля♯', 'Си'];
const STANDARD_OPEN_STRING_MIDI = [40, 45, 50, 55, 59, 64];

let selectedSongData = null;
let selectedDifficulty = 'all';
let selectedStringIndex = 0;
let selectedCapo = 0;
let tuningCheckActive = false;
let tuningCheckFrames = 0;
let tunerInTuneFrames = 0;
let tuningCheckDone = new Set();
let tuningCheckAutoTuneBefore = true;
let audioContext = null;
const microphoneEngine = new MicrophoneEngine();
let referenceAudioContext = null;
let microphoneStream = null;
let analyser = null;
let sampleBuffer = null;
let analysisTimer = null;
let favorites = loadFavorites();
let guideSongData = null;
let guideAudioKey = '';
let guideObjectUrl = null;
let guideEvents = [];
let guideEventIndex = -1;
let guideLearningActive = false;
let guideLearningScored = false;
let guideLiveAnimationFrame = null;
let guideLivePitchFrames = 0;
let guideLiveWrongFrames = 0;
let guideSessionResults = [];
let guideLastWrongMidi = null;
let guideFeedbackUntil = 0;
let calibrationIndex = 0;
let calibrationActive = false;
let visibleGuideChordIndex = -1;
let lessonSteps = [];
let lessonStepIndex = 0;
let lessonActive = false;
let lessonCorrectFrames = 0;
let lessonStepPassed = false;
let lessonPlaybackNodes = [];
let lessonPlaybackTimer = null;
let lessonPlaybackVisualTimer = null;
let lessonPlaybackTimeline = [];
let lessonPlaybackStartTime = 0;
let lessonPlaybackBeatDuration = 0;
let lessonTempoPercent = 70;
let livePracticeActive = false;
let livePracticeInterval = null;
let livePracticeBeatCount = 0;
let liveStepAdvanceTimer = null;
let targetPlaybackNode = null;
let targetPlaybackTimer = null;
let chordPreviewNodes = [];
let chordPreviewTimer = null;
let chordPreviewOwner = '';
let chordPreviewGeneration = 0;
let microphonePlaybackLockOwner = '';
let microphonePlaybackLockTimer = null;
let microphoneIgnoreUntil = 0;
let performanceRecorder = null;
let performanceChunks = [];
let performanceRecordingUrl = '';
let lessonMode = 'note';
let liveBeatIndex = 0;
const guitarSampleKeys = ['E2', 'A2', 'D3', 'G3', 'B3', 'E4'];
const guitarSampleBuffers = new Map();
const guitarSamplePromises = new Map();
let tempo = 80;
let metronomeTimer = null;
let metronomeBeat = 0;

function loadFavorites() {
    try {
        return new Set(JSON.parse(localStorage.getItem('guitarru:favorites') || '[]'));
    } catch {
        return new Set();
    }
}

function saveFavorites() {
    try {
        localStorage.setItem('guitarru:favorites', JSON.stringify([...favorites]));
    } catch {
        // Favorites remain available for this session if storage is unavailable.
    }
}

function updateLessonFlow(stage) {
    const flow = ['listen', 'play', 'check'];
    const current = stage === 'done' ? flow.length : flow.indexOf(stage);
    document.querySelectorAll('.lesson-flow-step').forEach((item, index) => {
        item.classList.toggle('active', index === current);
        item.classList.toggle('done', current === flow.length || index < current);
    });
}

function createHeartIcon() {
    const icon = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    icon.setAttribute('viewBox', '0 0 24 24');
    icon.setAttribute('aria-hidden', 'true');
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', 'M20.8 8.8c0 4.2-8.8 10.1-8.8 10.1S3.2 13 3.2 8.8A4.3 4.3 0 0 1 11 6.1l1 1 1-1a4.3 4.3 0 0 1 7.8 2.7Z');
    icon.append(path);
    return icon;
}

function renderSongs(query = '') {
    const normalizedQuery = query.trim().toLocaleLowerCase('ru');
    const matches = SONGS.filter(song =>
        `${song.artist} ${song.title}`.toLocaleLowerCase('ru').includes(normalizedQuery)
        && (selectedDifficulty === 'all' || song.difficulty === selectedDifficulty)
    );
    songList.replaceChildren();
    emptyState.hidden = matches.length > 0;
    songCount.textContent = `${String(matches.length).padStart(2, '0')}\nТРЕКОВ`;

    matches.forEach((song, index) => {
        const row = document.createElement('article');
        row.className = 'song-row';

        const selectButton = document.createElement('button');
        selectButton.className = 'song';
        selectButton.type = 'button';
        selectButton.addEventListener('click', () => selectSong(song));

        const artwork = createSongArtwork(song, index);

        const copy = document.createElement('span');
        copy.className = 'song-copy';
        const title = document.createElement('span');
        title.className = 'song-title';
        title.textContent = song.title;
        const artist = document.createElement('span');
        artist.className = 'song-artist';
        artist.textContent = song.artist;
        const difficulty = document.createElement('span');
        difficulty.className = `song-difficulty song-difficulty-${song.difficulty}`;
        difficulty.textContent = `${song.difficultyLabel} · ${song.tempo} BPM`;
        copy.append(title, artist, difficulty);
        selectButton.append(artwork, copy);

        const favorite = document.createElement('button');
        favorite.className = 'favorite-button';
        favorite.type = 'button';
        favorite.setAttribute('aria-label', favorites.has(song.id) ? 'Убрать из избранного' : 'В избранное');
        favorite.setAttribute('aria-pressed', String(favorites.has(song.id)));
        favorite.append(createHeartIcon());
        favorite.addEventListener('click', () => {
            if (favorites.has(song.id)) favorites.delete(song.id);
            else favorites.add(song.id);
            saveFavorites();
            const isFavorite = favorites.has(song.id);
            favorite.setAttribute('aria-label', isFavorite ? 'Убрать из избранного' : 'В избранное');
            favorite.setAttribute('aria-pressed', String(isFavorite));
        });

        const listen = document.createElement('button');
        listen.className = 'song-listen-button';
        listen.type = 'button';
        listen.setAttribute('aria-label', `Открыть ${song.title} в Яндекс Музыке`);
        listen.title = 'Слушать в Яндекс Музыке';
        listen.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18V5l12-2v13"></path><circle cx="6" cy="18" r="3"></circle><circle cx="18" cy="16" r="3"></circle></svg>';
        listen.addEventListener('click', event => {
            event.stopPropagation();
            const playerPanel = document.getElementById('musicPlayerPanel');
            if (song.yandexWidget) {
                document.getElementById('musicPlayerTitle').textContent = `${song.artist} — ${song.title}`;
                document.getElementById('musicPlayerFrame').src = song.yandexWidget;
                playerPanel.hidden = false;
                playerPanel.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
            } else {
                window.open(`https://music.yandex.ru/search?text=${encodeURIComponent(`${song.artist} ${song.title}`)}`, '_blank', 'noopener');
            }
        });

        row.append(selectButton, listen, favorite);
        songList.append(row);
    });
}

function createSongArtwork(song, index) {
    const artwork = document.createElement('span');
    artwork.className = `song-art song-art-${index % 5}`;
    artwork.setAttribute('aria-hidden', 'true');
    const art = {
        'kish-kukla-kolduna': '<circle cx="72" cy="72" r="53" fill="#eb7658"/><path d="M18 146 67 70l22 33 18-21 39 64Z" fill="#1b1721"/><path d="M67 70 87 36l22 46M71 72l-4 30m18-1 7 28" fill="none" stroke="#fff0d6" stroke-width="3"/><circle cx="72" cy="73" r="7" fill="#1b1721"/>',
        'kino-gruppa-krovi': '<path d="M72 17 87 55l40-13-24 34 31 25-42-2-9 43-17-40-39 17 23-35-32-24 41 2Z" fill="#ed5c50"/><path d="M18 137h108" stroke="#eee6d4" stroke-width="3"/>',
        'basta-vypusknoy': '<circle cx="108" cy="39" r="22" fill="#f7cb75"/><path d="M0 113q40-36 74 0t74 0v45H0Z" fill="#ed795b"/><path d="M0 133q40-31 74 0t74 0v25H0Z" fill="#302240"/><path d="M72 55v57m-13-2 13-14 13 14" fill="none" stroke="#fff0d6" stroke-width="3"/>',
        'kino-zvezda-po-imeni-solntse': '<circle cx="72" cy="69" r="37" fill="#f3bb62"/><path d="M12 146 72 69l60 77Z" fill="#d66c4e"/><path d="M72 69v77m-60 0h120" stroke="#fff1d2" stroke-width="3"/>',
        'kino-pachka-sigaret': '<path d="M27 33h73l20 24v72H27Z" fill="#d9d4c7"/><path d="M27 52h93M27 111h93" stroke="#ec6957" stroke-width="7"/><path d="M108 22v34" stroke="#f8d49a" stroke-width="5"/><path d="M108 19q-9-11 0-17 9 8 0 17Z" fill="#f8d49a"/>'
    }[song.id] || `<circle cx="72" cy="72" r="48" fill="#d8fa50"/><text x="72" y="91" text-anchor="middle" fill="#17151d" font-size="52" font-family="Georgia">${song.artist.slice(0,1)}</text>`;
    const title = song.title.replace(/[&<>"']/g, '');
    artwork.innerHTML = `<svg viewBox="0 0 144 144" role="img" aria-label="Обложка: ${title}"><rect width="144" height="144" fill="var(--cover-ground,#282336)"/>${art}<path d="M0 8h18M126 136h18" stroke="rgba(255,255,255,.75)" stroke-width="2"/></svg>`;
    return artwork;
}

function showScreen(screenId) {
    if (screenId === 'guideScreen' && !guideSongData) return;
    if (screenId === 'lessonScreen' && !selectedSongData) return;
    if (screenId === 'songPracticeScreen' && !selectedSongData) return;
    if (screenId !== 'lessonScreen') {
        lessonActive = false;
        if (livePracticeActive) stopLivePractice();
        if (lessonPlaybackNodes.length) stopLessonTrack();
    }
    if (screenId !== 'tunerScreen' && tuningCheckActive) stopTuningCheck(false);
    if (screenId !== 'guideScreen' && !guideAudio.paused) {
        guideAudio.pause();
        guideLearningActive = false;
    }
    document.querySelectorAll('.screen').forEach(screen => {
        screen.hidden = screen.id !== screenId;
    });
    if (screenId === 'courseScreen' || screenId === 'transitionScreen') {
        lessonActive = false;
        window.GuitarTraining?.screenChanged(screenId);
    }
    if (screenId === 'songPracticeScreen') window.GuitarTraining?.screenChanged(screenId);
    document.querySelectorAll('.nav-item').forEach(item => {
        const activeScreen = screenId === 'songPracticeScreen' ? 'courseScreen' : screenId;
        const active = item.dataset.screen === activeScreen;
        item.classList.toggle('active', active);
        if (active) item.setAttribute('aria-current', 'page');
        else item.removeAttribute('aria-current');
    });
    if (tg) tg.HapticFeedback?.selectionChanged?.();
}

document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', () => {
        if (item.dataset.screen === 'courseScreen') {
            if (selectedSongData) showScreen('courseScreen');
            else showScreen('songsScreen');
            return;
        }
        if (item.dataset.screen === 'lessonScreen') {
            if (selectedSongData?.guide) startSongLesson(false, true);
            else showScreen('songsScreen');
            return;
        }
        showScreen(item.dataset.screen);
    });
});

difficultyFilters.forEach(button => {
    button.addEventListener('click', () => {
        selectedDifficulty = button.dataset.difficulty;
        difficultyFilters.forEach(filter => {
            const active = filter === button;
            filter.classList.toggle('active', active);
            filter.setAttribute('aria-pressed', String(active));
        });
        renderSongs(search.value);
    });
});

function getStringMidi(song, index) {
    if (song?.midi?.[index] !== undefined) return song.midi[index];
    const note = song?.notes?.[index];
    if (!note) return STANDARD_OPEN_STRING_MIDI[index];
    const match = /^(C#|Db|D#|Eb|F#|Gb|G#|Ab|A#|Bb|[A-G])([0-8])?$/i.exec(note);
    if (!match) return STANDARD_OPEN_STRING_MIDI[index];
    const pitchClasses = { C: 0, 'C#': 1, Db: 1, D: 2, 'D#': 3, Eb: 3, E: 4, F: 5, 'F#': 6, Gb: 6, G: 7, 'G#': 8, Ab: 8, A: 9, 'A#': 10, Bb: 10, B: 11 };
    const pitch = pitchClasses[match[1][0].toUpperCase() + match[1].slice(1)];
    if (match[2]) return (Number(match[2]) + 1) * 12 + pitch;
    const aroundStandard = Math.round((STANDARD_OPEN_STRING_MIDI[index] - pitch) / 12);
    return pitch + aroundStandard * 12;
}

function midiToFrequency(midi) {
    return 440 * (2 ** ((midi - 69) / 12));
}

function midiToNote(midi) {
    const roundedMidi = Math.round(midi);
    const pitchClass = NOTE_NAMES[((roundedMidi % 12) + 12) % 12];
    const octave = Math.floor(roundedMidi / 12) - 1;
    return `${pitchClass}${octave}`;
}

function midiToTunerNote(midi) {
    const roundedMidi = Math.round(midi);
    const pitchClass = ((roundedMidi % 12) + 12) % 12;
    return `${TUNER_NOTE_NAMES[pitchClass]}${Math.floor(roundedMidi / 12) - 1}`;
}

function updateSongSetup(song, capo = selectedCapo) {
    if (!song) return;
    const strings = song.notes.map((note, index) => `${note}${Math.floor(getStringMidi(song, index) / 12) - 1}`).join('  ');
    const capoText = capo ? `каподастр ${capo}-й лад` : 'без каподастра';
    const referenceText = song.referenceOptions?.length
        ? ` · A=${song.referenceAHz} Гц${song.referenceAHz === 425 ? ' (примерно для записи)' : ' (стандарт)'}`
        : '';
    songSetupText.textContent = `${song.tuningName}: ${strings} · ${song.keyLabel ? `тональность ${song.keyLabel} · ` : ''}${capoText}${referenceText}`;
}

function renderTuningCheck() {
    updateTuningCheckUI();
}

function updateTuningCheckUI() {
    if (!selectedSongData) return;
    const checkedCount = tuningCheckDone.size;
    tuningCheckProgress.textContent = `${checkedCount} / 6`;
    tuningCheckMeter.style.width = `${(checkedCount / 6) * 100}%`;
    [...stringTargets.children].forEach((item, index) => {
        const isDone = tuningCheckDone.has(index);
        const isCurrent = index === selectedStringIndex;
        item.classList.toggle('checked', isDone);
        item.classList.toggle('current', isCurrent);
        item.setAttribute('aria-pressed', String(isCurrent));
    });
    document.querySelectorAll('.guitar-string, .tuning-peg').forEach(part => {
        const index = Number(part.dataset.stringIndex);
        part.classList.toggle('tuned', tuningCheckDone.has(index));
        part.classList.toggle('checking', tuningCheckActive && index === selectedStringIndex);
    });
    if (!tuningCheckActive && checkedCount === 6) tuningCheckStatus.textContent = 'Гитара в строю. Все шесть струн отмечены на грифе.';
}

async function startTuningCheck(restart = false) {
    if (tuningCheckActive && !restart) {
        stopTuningCheck(false);
        tuningCheckStatus.textContent = `Проверено ${tuningCheckDone.size} из 6 струн. Нажми кнопку, чтобы запустить проверку заново.`;
        return;
    }
    tuningCheckDone = new Set();
    tuningCheckFrames = 0;
    if (!tuningCheckActive) tuningCheckAutoTuneBefore = autoTuneToggle.checked;
    autoTuneToggle.checked = false;
    autoTuneToggle.disabled = true;
    selectedStringIndex = 0;
    tuningCheckActive = true;
    updateStringSelection();
    tuningCheckStatus.textContent = `Сыграй подсвеченную 6-ю струну · цель ${midiToTunerNote(getStringMidi(selectedSongData, selectedStringIndex))}. Если нота ниже — подтяни колок, если выше — ослабь.`;
    if (!microphoneStream) await startMicrophone();
    if (!microphoneStream) {
        stopTuningCheck(false);
    tuningCheckStatus.textContent = 'Проверка ждёт микрофон. Разреши доступ и нажми кнопку ещё раз.';
        return;
    }
    micStatus.textContent = 'Проверка строя · сыграй подсвеченную струну отдельно';
}

function stopTuningCheck(complete) {
    tuningCheckActive = false;
    tuningCheckFrames = 0;
    autoTuneToggle.disabled = false;
    autoTuneToggle.checked = tuningCheckAutoTuneBefore;
    updateStringSelection();
    if (complete) {
        tuningCheckStatus.textContent = 'Все шесть струн проверены и попали в строй этой песни. Отлично!';
        micStatus.textContent = 'Строй проверен · все 6 струн в норме';
    }
}

function advanceTuningCheck() {
    const checkedString = selectedStringIndex;
    tuningCheckDone.add(checkedString);
    tuningCheckFrames = 0;
    tg?.HapticFeedback?.notificationOccurred?.('success');
    if (tuningCheckDone.size === 6) {
        stopTuningCheck(true);
        return;
    }
    selectedStringIndex = [0, 1, 2, 3, 4, 5].find(index => !tuningCheckDone.has(index));
    updateStringSelection();
    const note = midiToTunerNote(getStringMidi(selectedSongData, selectedStringIndex));
    tuningCheckStatus.textContent = `✓ ${6 - checkedString}-я струна в строю. Теперь сыграй ${6 - selectedStringIndex}-ю · цель ${note}.`;
}

function updateLessonTempoLabel() {
    lessonTempoPercent = Number(lessonTempoSlider.value);
    const baseTempo = selectedSongData?.tempo || tempo;
    const playbackTempo = Math.round(baseTempo * lessonTempoPercent / 100);
    lessonTempoValue.textContent = `${lessonTempoPercent}% · ${playbackTempo} BPM`;
}

function updateStringSelection() {
    [...stringTargets.children].forEach((button, index) => {
        button.setAttribute('aria-pressed', String(index === selectedStringIndex));
    });
    tuningDisplay.classList.remove('in-tune');
    meterNeedle.dataset.inTune = 'false';
    document.querySelectorAll('.tuning-peg, .guitar-string').forEach(part => {
        part.classList.toggle('active', Number(part.dataset.stringIndex) === selectedStringIndex);
        if (part.classList.contains('tuning-peg')) part.classList.remove('in-tune');
    });
    updateTargetLabel();
    updateTuningCheckUI();
    if (tuningCheckActive) {
        const note = midiToTunerNote(getStringMidi(selectedSongData, selectedStringIndex));
        tuningCheckStatus.textContent = `Сыграй ${6 - selectedStringIndex}-ю струну · цель ${note}.`;
    }
}

function renderStringTargets() {
    stringTargets.replaceChildren();
    for (let index = 0; index < 6; index += 1) {
        const midi = getStringMidi(selectedSongData, index);
        const button = document.createElement('button');
        button.className = 'string-target';
        button.type = 'button';
        button.dataset.stringIndex = String(index);
        button.textContent = midiToTunerNote(midi);
        button.setAttribute('aria-label', `${6 - index}-я струна, ${midiToTunerNote(midi)}`);
        button.setAttribute('aria-pressed', String(index === selectedStringIndex));
        button.addEventListener('click', () => {
            selectedStringIndex = index;
            autoTuneToggle.checked = false;
            updateStringSelection();
            resetReading();
        });
        stringTargets.append(button);
    }
    updateStringSelection();
}

function updateTargetLabel() {
    const midi = getStringMidi(selectedSongData, selectedStringIndex);
    const frequency = midiToFrequency(midi) * ((selectedSongData?.referenceAHz || 440) / 440);
    targetNote.textContent = `${6 - selectedStringIndex}-я струна · цель ${midiToTunerNote(midi)} · ${frequency.toFixed(1)} Гц`;
}

function selectSong(song) {
    if (tuningCheckActive) stopTuningCheck(false);
    lessonActive = false;
    selectedSongData = song;
    lessonTempoSlider.value = String(song.trainingTempoPercent || 70);
    updateLessonTempoLabel();
    selectedStringIndex = 0;
    selectedCapo = 0;
    tuning.textContent = song.tuningName;
    tuningCheckDone = new Set();
    tuningCheckActive = false;
    tuningCheckFrames = 0;
    tunerRestartButton.disabled = false;
    selectedSong.textContent = `${song.artist} — ${song.title}`;
    tuningNote.textContent = song.note;
    updateSongSetup(song);
    referenceAControl.hidden = !song.referenceOptions?.length;
    referenceASelect.replaceChildren();
    (song.referenceOptions || []).forEach(hz => {
        const option = document.createElement('option');
        option.value = String(hz);
        option.textContent = `A = ${hz} Гц${hz === 425 ? ' · запись (примерно)' : ' · стандарт'}`;
        referenceASelect.append(option);
    });
    referenceASelect.value = String(song.referenceAHz || 440);
    source.href = song.sourceUrl;
    source.textContent = song.sourceLabel;
    source.hidden = !song.sourceUrl;
    guideSongData = song.guide ? song : null;
    openGuideButton.disabled = !guideSongData;
    openGuideButton.textContent = guideSongData ? 'Играть эту песню' : 'Урок скоро появится';
    openSyncGuideButton.textContent = guideSongData ? 'Разбор записи' : 'Урок скоро появится';
    openSyncGuideButton.disabled = !guideSongData;
    openSyncGuideButton.hidden = true;
    guideNav.removeAttribute('aria-disabled');
    autoTuneToggle.checked = true;
    renderStringTargets();
    renderTuningCheck();
    resetReading();
    window.GuitarTraining?.selectSong(song);
    window.GuitarSongView?.selectSong(song);
    showScreen(window.GuitarTraining ? 'courseScreen' : 'tunerScreen');
}

function getCalibrationStorageKey() {
    return `guitarru:guide:${guideSongData.id}:${guideSectionSelect.value || 0}`;
}

function getActiveGuideSection() {
    return guideSongData?.guide?.sections?.[Number(guideSectionSelect.value)] || guideSongData?.guide || null;
}

function getActiveGuideChords() {
    const section = getActiveGuideSection();
    return section?.chords || guideSongData?.guide?.chords || [];
}

function setGuideStep(step) {
    guideStepItems.forEach(item => {
        const itemStep = item.dataset.guideStep;
        item.classList.toggle('active', itemStep === step);
        item.classList.toggle('done', itemStep === 'prepare' && step !== 'prepare' || itemStep === 'play' && step === 'review');
    });
    guideSetupCard.classList.toggle('is-compact', step !== 'prepare');
    guideEditSetup.hidden = step === 'prepare';
    if (step === 'play') {
        guideCoachTitle.textContent = 'Играем вместе';
        guidePlayerHint.textContent = guideEvents.length ? 'Слушай запись: я покажу следующий аккорд заранее' : 'Сначала добавь метки аккордов в настройках ниже';
    }
    if (step === 'review') guideCoachTitle.textContent = 'Разберём, что получилось';
}

function showGuideCoach(title, message, tone = 'neutral') {
    guideCoachTitle.textContent = title;
    guideStatus.textContent = message;
    const toast = document.getElementById('guideCoachToast');
    toast.dataset.tone = tone;
    toast.classList.remove('coach-arrive');
    requestAnimationFrame(() => toast.classList.add('coach-arrive'));
}

function populateGuideSections(selectedIndex = 0) {
    const sections = guideSongData?.guide?.sections || [];
    guideSectionSelect.replaceChildren();
    if (!sections.length) {
        const option = document.createElement('option');
        option.value = '0';
        option.textContent = guideSongData?.guide?.section || 'Вся песня';
        guideSectionSelect.append(option);
        return;
    }
    sections.forEach((section, index) => {
        const option = document.createElement('option');
        option.value = String(index);
        option.textContent = section.name;
        guideSectionSelect.append(option);
    });
    guideSectionSelect.value = String(Math.min(selectedIndex, sections.length - 1));
}

function getGuideBeatCount() {
    const [numerator = '4', denominator = '4'] = String(guideSongData?.meter || '4/4').split('/');
    const top = Number(numerator) || 4;
    const quarterBeats = denominator === '8' ? Math.ceil(top / 2) : top;
    return Math.max(1, Math.min(12, quarterBeats));
}

function renderGuideRhythm() {
    const tempo = guideSongData?.tempo || 80;
    const meter = guideSongData?.meter || '4/4';
    const beatCount = getGuideBeatCount();
    guideTempo.textContent = `${tempo} BPM`;
    guideMeter.textContent = meter;
    guideBeatTrack.replaceChildren();
    Array.from({ length: beatCount }, (_, index) => {
        const beat = document.createElement('i');
        beat.textContent = String(index + 1);
        beat.dataset.beat = String(index);
        guideBeatTrack.append(beat);
    });
    guideStrumPattern.replaceChildren();
    const pattern = guideSongData?.strumPattern || [];
    pattern.forEach((stroke, index) => {
        const beat = document.createElement('i');
        beat.className = `guide-strum${stroke.up ? ' up' : ' down'}`;
        beat.textContent = stroke.up ? '↑' : '↓';
        beat.dataset.pulse = String(Math.round(stroke.beat * 2));
        beat.setAttribute('aria-label', `${stroke.up ? 'Вверх' : 'Вниз'}, удар ${index + 1}`);
        guideStrumPattern.append(beat);
    });
}

function updateGuideRhythm() {
    const tempo = guideSongData?.tempo || 80;
    const beatCount = getGuideBeatCount();
    const rhythmStart = guideEvents[0]?.time || 0;
    const pulse = Math.floor(Math.max(0, guideAudio.currentTime - rhythmStart) * tempo / 30);
    const beat = Math.floor(pulse / 2) % beatCount;
    const bar = Math.floor(pulse / (beatCount * 2)) + 1;
    guideBeatTrack.querySelectorAll('[data-beat]').forEach((item, index) => {
        item.classList.toggle('active', index === beat && !guideAudio.paused);
        item.classList.toggle('passed', index < beat);
    });
    guideStrumPattern.querySelectorAll('[data-pulse]').forEach(item => {
        item.classList.toggle('active', Number(item.dataset.pulse) === pulse % (beatCount * 2) && !guideAudio.paused);
    });
    guidePlaybackState.textContent = calibrationActive ? 'РАЗМЕТКА' : guideAudio.paused ? 'ПАУЗА' : `ТАКТ ${bar} · ДОЛЯ ${beat + 1}`;
}

function loadGuideSection() {
    if (!guideSongData?.guide) return;
    if (!guideAudio.paused) guideAudio.pause();
    if (Number.isFinite(guideAudio.duration)) guideAudio.currentTime = 0;
    setGuideStep('prepare');
    const section = getActiveGuideSection();
    guideSectionTitle.textContent = section.name || guideSongData.guide.section;
    guideDescription.textContent = section.description || guideSongData.guide.description;
    selectedCapo = section.capo ?? 0;
    renderChordSequence();
    renderGuideRhythm();
    calibrationActive = false;
    guideLearningActive = false;
    guideReviewSummary.hidden = true;
    guideEventIndex = -1;
    guideEvents = [];
    try {
        const saved = JSON.parse(localStorage.getItem(getCalibrationStorageKey()) || 'null');
        if (saved?.audioKey === guideAudioKey && Array.isArray(saved.events)) guideEvents = saved.events;
    } catch { guideEvents = []; }
    guideEventIndex = guideEvents.length ? 0 : -1;
    calibrateButton.disabled = !guideAudioKey;
    calibrateButton.textContent = guideEvents.length ? 'Переразметить подсказки' : 'Начать разметку';
    markChordButton.disabled = true;
    guideCalibration.open = guideEvents.length === 0 && Boolean(guideAudioKey);
    guideCalibrationHint.textContent = guideEvents.length ? 'Метки сохранены для этой части' : 'Один раз для выбранной записи';
    const sectionStatus = guideEvents.length
        ? 'Часть песни готова. Надень наушники, включи микрофон и нажми Play.'
        : guideAudioKey ? 'Запись загружена. Отметь смены аккордов этой части один раз.' : 'Добавь запись и мы вместе отметим аккорды.';
    showGuideCoach('Часть песни выбрана', sectionStatus);
    guidePlayerHint.textContent = guideEvents.length ? 'Готово · нажми Play, когда будешь готов' : 'Загрузи запись — затем синхронизируем аккорды';
    guideCueCountdown.textContent = guideEvents.length ? 'ГОТОВ К СТАРТУ' : 'НУЖНА РАЗМЕТКА';
    guideNextIn.textContent = 'СЛУШАЙ ЗАПИСЬ';
    guideProgressLabel.textContent = guideEvents.length ? `0 из ${guideEvents.length} смен` : 'Добавь запись';
    setGuideChord(0);
    updateGuideTimeline();
    renderGuideTimelineMarkers();
}

function openSongGuide() {
    if (!guideSongData?.guide) return;
    lessonActive = false;
    guideLearningActive = false;
    guideReviewSummary.hidden = true;
    guideSongTitle.textContent = `${guideSongData.artist} — ${guideSongData.title}`;
    populateGuideSections(Number(lessonSectionSelect.value) || 0);
    guideSource.href = guideSongData.guide.chordSourceUrl;
    guideSource.textContent = guideSongData.guide.chordSourceLabel;
    loadGuideSection();
    setGuideStep('prepare');
    guideMicToggle.textContent = microphoneStream ? 'Выключить микрофон' : 'Включить прослушивание гитары';
    guidePitchStatus.textContent = microphoneStream ? 'Микрофон включён' : 'Микрофон выключен';
    showScreen('guideScreen');
}

function renderChordSequence() {
    chordSequence.replaceChildren();
    getActiveGuideChords().forEach((chord, index) => {
        const step = document.createElement('span');
        step.className = 'chord-step';
        step.textContent = chord;
        step.dataset.chordIndex = String(index);
        chordSequence.append(step);
    });
    updateSequenceHighlight();
}

function updateSequenceHighlight() {
    chordSequence.querySelectorAll('.chord-step').forEach((step, index) => {
        step.classList.toggle('active', index === visibleGuideChordIndex);
    });
    const activeStep = chordSequence.querySelector('.chord-step.active');
    activeStep?.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
}

function formatGuideTime(seconds) {
    if (!Number.isFinite(seconds)) return '0:00';
    const whole = Math.max(0, Math.floor(seconds));
    return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, '0')}`;
}

function updateGuideTimeline() {
    const duration = Number.isFinite(guideAudio.duration) ? guideAudio.duration : 0;
    const currentTime = guideAudio.currentTime || 0;
    guideElapsed.textContent = formatGuideTime(currentTime);
    guideDuration.textContent = formatGuideTime(duration);
    guideScrubber.max = String(Math.max(duration, 1));
    if (!guideScrubber.matches(':active')) guideScrubber.value = String(currentTime);
    guideTimelineProgress.style.width = `${duration ? (currentTime / duration) * 100 : 0}%`;
    const total = guideEvents.length;
    guideProgressLabel.textContent = total
        ? `${Math.max(0, guideEventIndex + 1)} из ${total} аккордов`
        : 'Сначала отметим аккорды';
}

function renderGuideTimelineMarkers() {
    guideTimelineMarkers.replaceChildren();
    const duration = guideAudio.duration;
    if (!duration || !guideEvents.length) return;
    guideEvents.forEach((event, index) => {
        const marker = document.createElement('i');
        marker.className = `guide-timeline-marker${index === guideEventIndex ? ' active' : ''}`;
        marker.style.left = `${Math.max(0, Math.min(100, (event.time / duration) * 100))}%`;
        marker.title = `${formatGuideTime(event.time)} · ${event.chord}`;
        guideTimelineMarkers.append(marker);
    });
}

function updateGuideCountdown() {
    if (!guideLearningActive || guideAudio.paused) return;
    if (performance.now() < guideFeedbackUntil) return;
    if (guideEventIndex < 0 && guideEvents[0]) {
        const remaining = Math.max(0, guideEvents[0].time - guideAudio.currentTime);
        guideCueCountdown.textContent = `ПЕРВЫЙ ЧЕРЕЗ ${remaining.toFixed(1)} С`;
        guideNextIn.textContent = 'ПРИГОТОВЬСЯ';
        guideLiveInstruction.textContent = `Первый аккорд ${guideEvents[0].chord} начнётся через ${remaining.toFixed(1)} сек.`;
        return;
    }
    const current = guideEvents[guideEventIndex];
    const next = guideEvents[guideEventIndex + 1];
    if (!current) return;
    const chord = current.chord;
    let instruction;
    if (next) {
        const remaining = Math.max(0, next.time - guideAudio.currentTime);
        guideCueCountdown.textContent = remaining < 1 ? 'СМЕНА СЕЙЧАС' : `ДАЛЬШЕ ЧЕРЕЗ ${remaining.toFixed(1)} С`;
        guideNextIn.textContent = remaining < 1 ? 'ПРИГОТОВЬСЯ' : `ЧЕРЕЗ ${remaining.toFixed(1)} СЕК`;
        instruction = remaining > 1.2
            ? `Сыграй ${chord}. Следующий аккорд через ${remaining.toFixed(1)} сек.`
            : `Готовься: дальше ${next.chord}`;
    } else {
        guideCueCountdown.textContent = 'ФИНАЛЬНЫЙ АККОРД';
        guideNextIn.textContent = 'ДЕРЖИ ЕГО ДО КОНЦА';
        instruction = `Последний аккорд фрагмента · ${chord}`;
    }
    if (guideLiveInstruction.textContent !== instruction) guideLiveInstruction.textContent = instruction;
}

function animateGuidePlayback() {
    updateGuideFromAudio();
    updateGuideTimeline();
    updateGuideCountdown();
    updateGuideRhythm();
    if (!guideAudio.paused && !guideAudio.ended) guideLiveAnimationFrame = window.requestAnimationFrame(animateGuidePlayback);
    else guideLiveAnimationFrame = null;
}

function drawChord(name, target = chordDiagram, activeStringIndex = null, stringPassed = false) {
    const passedStrings = stringPassed && activeStringIndex !== null ? new Set([activeStringIndex]) : new Set();
    const svg = window.GuitarChords?.renderChordDiagram(name, { size: 'large', activeStringIndex, passedStrings });
    if (!svg) { target.replaceChildren(); return; }
    target.replaceChildren(svg);
}

function buildLessonSteps(song) {
    const section = song.guide.sections?.[Number(lessonSectionSelect.value)];
    const capo = section?.capo ?? 0;
    const pitchRatio = (song.referenceAHz || 440) / 440;
    const selectedChords = section?.chords || song.guide.lessonChords || song.guide.chords;
    if (lessonMode === 'fragment') {
        return selectedChords.map((chord, index) => ({ chord, index, capo, pitchRatio, mode: 'fragment' }));
    }
    const chords = selectedChords;
    const steps = [];
    chords.forEach((chord, chordIndex) => {
        const fingering = window.GuitarChords?.requireShape(chord)?.frets;
        if (!fingering) return;
        fingering.forEach((fret, stringIndex) => {
            if (fret === null) return;
            steps.push({
                chord,
                chordIndex,
                mode: 'note',
                stringIndex,
                fret,
                capo,
                pitchRatio,
                midi: STANDARD_OPEN_STRING_MIDI[stringIndex] + fret + capo
            });
        });
    });
    return steps;
}

function renderLessonStep() {
    lessonStatus.classList.remove('correct');
    lessonFrequencyLine?.setAttribute('data-state', 'waiting');
    lessonFrequencyHistory.length = 0;
    lessonFrequencyPath?.setAttribute('d', 'M0 29 L220 29');
    const step = lessonSteps[lessonStepIndex];
    if (!step) {
        updateLessonFlow('done');
        listenChordButton.hidden = true;
        lessonNextButton.hidden = false;
        lessonActive = false;
        lessonProgressText.textContent = 'Урок завершён';
        lessonProgressPercent.textContent = '100%';
        lessonProgressBar.style.width = '100%';
        lessonTargetNote.textContent = '✓';
        lessonTargetPosition.textContent = 'Все ноты пройдены';
        lessonChordName.textContent = 'Готово';
        lessonStatus.textContent = 'Отличная работа! Можно пройти круг ещё раз или выбрать другую песню.';
        lessonNextButton.disabled = true;
        lessonNextButton.textContent = 'Урок завершён';
        return;
    }

    const total = lessonSteps.length;
    const progress = Math.round((lessonStepIndex / total) * 100);
    if (step.mode === 'fragment') {
        updateLessonFlow('play');
        lessonPitchReadout.hidden = true;
        lessonNextButton.hidden = false;
        lessonStringProgress.replaceChildren();
        lessonStringProgress.hidden = true;
        lessonProgressText.textContent = `Аккорд ${lessonStepIndex + 1} из ${total}`;
        lessonProgressPercent.textContent = `${progress}%`;
        lessonProgressBar.style.width = `${progress}%`;
        lessonCardEyebrow.textContent = 'СЫГРАЙ АККОРД';
        lessonTargetNote.textContent = step.chord;
        lessonTargetPosition.textContent = step.capo ? `Сыграй аккорд целиком · каподастр на ${step.capo}-м ладу` : 'Сыграй аккорд целиком, затем перейди дальше';
        lessonChordName.textContent = step.chord;
        lessonNextChordPreview.textContent = lessonSteps[lessonStepIndex + 1]
            ? `ДАЛЕЕ · ${lessonSteps[lessonStepIndex + 1].chord}`
            : 'КОНЕЦ ЧАСТИ';
        drawChord(step.chord, document.getElementById('lessonChordDiagram'));
        lessonCorrectFrames = 0;
        lessonStepPassed = true;
        lessonNextButton.disabled = false;
        lessonNextButton.textContent = lessonStepIndex === total - 1 ? 'Завершить фрагмент' : 'Я сыграл · следующий аккорд';
        lessonStatus.classList.remove('correct');
        lessonStatus.textContent = `Аккорд ${step.chord}${step.capo ? `; установи каподастр на ${step.capo}-м ладу` : ''}. Схема показывает аппликатуру; сыграй в своём темпе и нажми кнопку.`;
        listenTargetButton.hidden = true;
        listenChordButton.hidden = false;
        lessonMicToggle.hidden = true;
        lessonModeHint.textContent = 'Этот режим ведёт по аккордам. Проверка полного аккорда микрофоном пока не включена; для проверки отдельной ноты выбери «По нотам». Звучит учебный гитарный семпл, не оригинальная фонограмма.';
        return;
    }
    lessonCardEyebrow.textContent = 'СЫГРАЙ ПО ПОДСВЕЧЕННОЙ СТРУНЕ';
    lessonPitchReadout.hidden = false;
    lessonNextButton.hidden = livePracticeActive;
    updateLessonFlow(microphoneStream ? 'play' : 'listen');
    listenTargetButton.hidden = false;
    listenChordButton.hidden = false;
    lessonMicToggle.hidden = false;
    lessonModeHint.textContent = 'Включи микрофон и сыграй подсвеченную струну. После проверки отметка станет зелёной; переходи к следующей струне, когда будешь готов.';
    const fretLabel = step.fret === 0
        ? (step.capo ? 'открытая от каподастра' : 'открытая струна')
        : `${step.fret}-й лад${step.capo ? ' от каподастра' : ''}`;
    lessonProgressText.textContent = `Нота ${lessonStepIndex + 1} из ${total}`;
    lessonProgressPercent.textContent = `${progress}%`;
    lessonProgressBar.style.width = `${progress}%`;
    lessonTargetNote.textContent = midiToNote(step.midi);
    lessonTargetPosition.textContent = `${6 - step.stringIndex}-я струна · ${fretLabel}${step.capo ? ` · каподастр ${step.capo}-й лад` : ''}`;
    lessonChordName.textContent = step.chord;
    const followingChord = lessonSteps.slice(lessonStepIndex + 1).find(item => item.chordIndex !== step.chordIndex);
    lessonNextChordPreview.textContent = followingChord ? `ДАЛЕЕ · ${followingChord.chord}` : 'КОНЕЦ ЧАСТИ';
    drawChord(step.chord, document.getElementById('lessonChordDiagram'), step.stringIndex);
    updateLessonStringProgress(step);
    lessonCorrectFrames = 0;
    lessonStepPassed = false;
    lessonNextButton.disabled = true;
    lessonNextButton.textContent = 'Сначала сыграй верную ноту';
    lessonStatus.textContent = microphoneStream
        ? `Сейчас подсвечена ${6 - step.stringIndex}-я струна: ${fretLabel}. Сыграй одну струну, приложение проверит её.`
        : 'Нажми «Включить микрофон», затем сыграй подсвеченную струну. После верной ноты можно продолжить в своём темпе.';
}

function updateLessonStringProgress(step) {
    lessonStringProgress.replaceChildren();
    lessonStringProgress.hidden = step?.mode !== 'note';
    if (!step || step.mode !== 'note') return;
    const chordSteps = lessonSteps.filter(item => item.chordIndex === step.chordIndex);
    chordSteps.forEach(item => {
        const index = lessonSteps.indexOf(item);
        const marker = document.createElement('span');
        marker.className = 'lesson-string-marker';
        marker.textContent = String(6 - item.stringIndex);
        marker.title = `${6 - item.stringIndex}-я струна · ${midiToNote(item.midi)}`;
        marker.classList.toggle('current', item === step);
        marker.classList.toggle('played', index < lessonStepIndex || (item === step && lessonStepPassed));
        lessonStringProgress.append(marker);
    });
}

function startSongLesson(preserveSection = false, launchLive = false) {
    if (!selectedSongData?.guide) return;
    if (livePracticeActive) stopLivePractice();
    const previousSection = preserveSection ? lessonSectionSelect.value : '0';
    lessonSongTitle.textContent = `${selectedSongData.artist} — ${selectedSongData.title}`;
    lessonMode = document.querySelector('.lesson-mode.active')?.dataset.mode || 'note';
    lessonSectionSelect.replaceChildren();
    (selectedSongData.guide.sections || [{ name: selectedSongData.guide.section, chords: selectedSongData.guide.lessonChords }]).forEach((part, index) => {
        const sectionOption = document.createElement('option');
        sectionOption.value = String(index);
        sectionOption.textContent = part.name;
        lessonSectionSelect.append(sectionOption);
    });
    lessonSectionSelect.value = previousSection;
    selectedCapo = selectedSongData.guide.sections?.[Number(lessonSectionSelect.value)]?.capo ?? 0;
    updateSongSetup(selectedSongData);
    lessonSteps = buildLessonSteps(selectedSongData);
    lessonStepIndex = 0;
    lessonActive = true;
    stopLessonTrack();
    renderLessonStep();
    showScreen('lessonScreen');
    if (launchLive) {
        startLivePractice();
        if (!microphoneStream) startMicrophone();
    }
}

function advanceLesson() {
    if (!lessonStepPassed) return;
    if (liveStepAdvanceTimer !== null) {
        window.clearTimeout(liveStepAdvanceTimer);
        liveStepAdvanceTimer = null;
    }
    lessonStepIndex += 1;
    if (lessonStepIndex >= lessonSteps.length && livePracticeActive) stopLivePractice();
    renderLessonStep();
}

async function getReferenceAudioContext() {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) throw new Error('В этом браузере нет поддержки звука.');
    if (!referenceAudioContext || referenceAudioContext.state === 'closed') {
        referenceAudioContext = new AudioContextClass();
    }
    if (referenceAudioContext.state === 'suspended') await referenceAudioContext.resume();
    return referenceAudioContext;
}

async function loadGuitarSample(stringIndex, context) {
    const key = guitarSampleKeys[stringIndex];
    if (guitarSampleBuffers.has(key)) return guitarSampleBuffers.get(key);
    if (!guitarSamplePromises.has(key)) {
        guitarSamplePromises.set(key, fetch(`audio/guitar/${key}.ogg`).then(async response => {
            if (response.ok) return response.arrayBuffer();
            const encodedResponse = await fetch(`audio/guitar/${key}.ogg.b64`);
            if (!encodedResponse.ok) throw new Error('Аудиосэмпл недоступен.');
            const binary = atob((await encodedResponse.text()).replace(/\s/g, ''));
            return Uint8Array.from(binary, char => char.charCodeAt(0)).buffer;
        })
            .then(bytes => context.decodeAudioData(bytes))
            .then(buffer => { guitarSampleBuffers.set(key, buffer); return buffer; })
            .catch(error => { guitarSamplePromises.delete(key); throw error; }));
    }
    return guitarSamplePromises.get(key);
}

function lockMicrophoneForPlayback(owner, durationMs, statusText) {
    microphonePlaybackLockOwner = owner;
    microphoneIgnoreUntil = performance.now() + durationMs;
    lessonCorrectFrames = 0;
    if (microphonePlaybackLockTimer !== null) window.clearTimeout(microphonePlaybackLockTimer);
    if (lessonActive && !lessonStepPassed) lessonStatus.textContent = statusText;
    microphonePlaybackLockTimer = window.setTimeout(() => unlockMicrophoneAfterPlayback(owner, 350), durationMs);
}

function unlockMicrophoneAfterPlayback(owner, settleMs = 0) {
    if (microphonePlaybackLockOwner !== owner && microphonePlaybackLockOwner !== `${owner}-tail`) return;
    if (microphonePlaybackLockTimer !== null) {
        window.clearTimeout(microphonePlaybackLockTimer);
        microphonePlaybackLockTimer = null;
    }
    if (settleMs > 0) {
        microphonePlaybackLockOwner = `${owner}-tail`;
        microphoneIgnoreUntil = performance.now() + settleMs;
        microphonePlaybackLockTimer = window.setTimeout(() => unlockMicrophoneAfterPlayback(`${owner}-tail`), settleMs);
        return;
    }
    microphonePlaybackLockOwner = '';
    microphoneIgnoreUntil = 0;
    if (lessonActive && !lessonStepPassed) {
        lessonStatus.textContent = 'Пример закончился. Теперь сыграй подсвеченную струну — микрофон слушает тебя.';
        updateLessonFlow('play');
    }
}

function cancelMicrophonePlaybackLock(owner, settleMs = 0) {
    if (microphonePlaybackLockOwner !== owner && microphonePlaybackLockOwner !== `${owner}-tail`) return;
    unlockMicrophoneAfterPlayback(microphonePlaybackLockOwner, settleMs);
}

async function togglePerformanceRecording() {
    if (performanceRecorder?.state === 'recording') {
        performanceRecorder.stop();
        return;
    }
    if (!window.MediaRecorder) {
        performanceStatus.textContent = 'Запись недоступна в этом браузере. Открой приложение в Safari или Telegram.';
        return;
    }
    stopLessonTrack();
    stopTargetNote();
    performanceAudio.pause();
    if (!microphoneStream) await startMicrophone();
    if (!microphoneStream) {
        performanceStatus.textContent = 'Сначала разреши доступ к микрофону.';
        return;
    }
    const mimeType = ['audio/webm;codecs=opus', 'audio/mp4', 'audio/webm']
        .find(type => MediaRecorder.isTypeSupported?.(type));
    try {
        performanceChunks = [];
        if (performanceRecordingUrl) {
            URL.revokeObjectURL(performanceRecordingUrl);
            performanceRecordingUrl = '';
        }
        performanceAudio.pause();
        performanceAudio.removeAttribute('src');
        performanceAudio.load();
        performanceAudio.hidden = true;
        performanceRecorder = mimeType ? new MediaRecorder(microphoneStream, { mimeType }) : new MediaRecorder(microphoneStream);
        performanceRecorder.addEventListener('dataavailable', event => {
            if (event.data?.size) performanceChunks.push(event.data);
        });
        performanceRecorder.addEventListener('stop', () => {
            recordPerformanceButton.textContent = '● Записать ещё';
            recordPerformanceButton.classList.remove('recording');
            if (!performanceChunks.length) {
                performanceStatus.textContent = 'Запись пустая. Проверь микрофон и попробуй ещё раз.';
                return;
            }
            const blob = new Blob(performanceChunks, { type: performanceRecorder.mimeType || 'audio/webm' });
            if (performanceRecordingUrl) URL.revokeObjectURL(performanceRecordingUrl);
            performanceRecordingUrl = URL.createObjectURL(blob);
            performanceAudio.src = performanceRecordingUrl;
            performanceAudio.hidden = false;
            playPerformanceButton.disabled = false;
            recordPerformanceButton.textContent = '● Записать ещё';
            recordPerformanceButton.classList.remove('recording');
            performanceStatus.textContent = `Готово · ${Math.max(1, Math.round(performanceAudio.duration || 0))} сек · хранится только на устройстве`;
        });
        performanceRecorder.start(250);
        recordPerformanceButton.textContent = '■ Остановить запись';
        recordPerformanceButton.classList.add('recording');
        playPerformanceButton.disabled = true;
        performanceStatus.textContent = 'Записываю микрофон. Сопровождение и пример остановлены.';
    } catch (error) {
        performanceStatus.textContent = error.message || 'Не удалось начать запись.';
    }
}

async function togglePerformancePlayback() {
    if (!performanceAudio.src) return;
    if (performanceAudio.paused) {
        if (livePracticeActive) stopLivePractice();
        stopLessonTrack();
        stopTargetNote();
        try { await performanceAudio.play(); }
        catch { performanceStatus.textContent = 'Нажми воспроизведение на аудиоплеере.'; }
    } else {
        performanceAudio.pause();
    }
}

async function scheduleLessonTone(midi, startTime, duration = 0.3, stringIndex = null, pitchRatio = 1, velocity = 1, openMidi = null) {
    const context = await getReferenceAudioContext();
    if (stringIndex !== null && guitarSampleKeys[stringIndex]) {
        let buffer;
        try {
            buffer = await loadGuitarSample(stringIndex, context);
        } catch (error) {
            console.warn('Guitar sample unavailable, using synthesized fallback.', error);
            buffer = null;
        }
        if (!buffer) return scheduleLessonTone(midi, startTime, duration, null, pitchRatio, velocity, openMidi);
        const player = context.createBufferSource();
        const gain = context.createGain();
        player.buffer = buffer;
        const baseMidi = openMidi ?? STANDARD_OPEN_STRING_MIDI[stringIndex];
        player.playbackRate.setValueAtTime(2 ** ((midi - baseMidi) / 12) * pitchRatio, startTime);
        const noteDuration = Math.min(duration, buffer.duration);
        gain.gain.setValueAtTime(0.0001, startTime);
        gain.gain.linearRampToValueAtTime(0.72 * velocity, startTime + 0.006);
        gain.gain.setTargetAtTime(0.0001, startTime + Math.min(0.18, noteDuration * 0.25), Math.max(0.22, noteDuration * 0.42));
        player.connect(gain).connect(context.destination);
        player.start(startTime);
        player.stop(startTime + noteDuration + 0.02);
        return player;
    }
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    const frequency = midiToFrequency(midi);
    oscillator.type = 'triangle';
    oscillator.frequency.setValueAtTime(frequency, startTime);
    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.exponentialRampToValueAtTime(0.13, startTime + 0.018);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);
    oscillator.connect(gain);
    gain.connect(context.destination);
    oscillator.start(startTime);
    oscillator.stop(startTime + duration + 0.02);
    return oscillator;
}

function stopChordPreview() {
    chordPreviewGeneration += 1;
    if (chordPreviewTimer !== null) {
        window.clearTimeout(chordPreviewTimer);
        chordPreviewTimer = null;
    }
    chordPreviewNodes.forEach(node => { try { node.stop(); } catch { /* The chord sample has already ended. */ } });
    chordPreviewNodes = [];
    if (chordPreviewOwner) unlockMicrophoneAfterPlayback(chordPreviewOwner, 250);
    chordPreviewOwner = '';
    listenChordButton.textContent = '▶ Послушать аккорд';
    playLibraryChordButton.textContent = '▶ Послушать выбранный аккорд';
}

function setChordPreviewStatus(message) {
    chordPreviewStatus.textContent = message;
    if (lessonActive) lessonStatus.textContent = message;
}

async function playChordPreview(chord, { capo = 0, pitchRatio = 1 } = {}) {
    if (!chord) return;
    if (performanceRecorder?.state === 'recording') {
        setChordPreviewStatus('Сначала останови запись, затем послушай аккорд.');
        return;
    }
    stopChordPreview();
    const request = chordPreviewGeneration;
    if (livePracticeActive) stopLivePractice();
    stopTargetNote();
    stopLessonTrack();
    performanceAudio.pause();

    const shape = window.GuitarChords?.get(chord);
    if (!shape) {
        setChordPreviewStatus(`Не удалось найти аппликатуру аккорда ${chord}.`);
        return;
    }
    const playable = shape.frets.map((fret, index) => fret === null ? null : {
        index,
        openMidi: getStringMidi(selectedSongData, index),
        midi: getStringMidi(selectedSongData, index) + fret + capo
    }).filter(Boolean);
    if (!playable.length) return;

    try {
        const context = await getReferenceAudioContext();
        setChordPreviewStatus(`Подготавливаю звучание аккорда ${chord}…`);
        const buffers = await Promise.all(playable.map(note => loadGuitarSample(note.index, context).catch(() => null)));
        if (request !== chordPreviewGeneration) return;

        const strumGap = 0.045;
        const noteDuration = 1.35;
        const durationMs = (noteDuration + strumGap * (playable.length - 1) + 0.1) * 1000;
        const owner = `chord-preview-${request}`;
        chordPreviewOwner = owner;
        lockMicrophoneForPlayback(owner, durationMs, `Слушай пример аккорда ${chord} — микрофон не засчитывает его как твою игру.`);
        listenChordButton.textContent = '♫ Играет аккорд';
        playLibraryChordButton.textContent = '♫ Играет аккорд';
        setChordPreviewStatus(`Слушай, как звучит аккорд ${chord}.`);

        const startTime = context.currentTime + 0.08;
        const nodes = await Promise.all(playable.map((note, index) => scheduleLessonTone(
            note.midi,
            startTime + index * strumGap,
            noteDuration,
            buffers[index] ? note.index : null,
            pitchRatio,
            buffers[index] ? 0.18 : 0.6,
            note.openMidi
        )));
        if (request !== chordPreviewGeneration) {
            nodes.forEach(node => { try { node.stop(); } catch { /* Cancelled before the preview began. */ } });
            return;
        }
        chordPreviewNodes = nodes.filter(Boolean);
        chordPreviewTimer = window.setTimeout(() => {
            chordPreviewTimer = null;
            chordPreviewNodes = [];
            chordPreviewOwner = '';
            listenChordButton.textContent = '▶ Послушать аккорд';
            playLibraryChordButton.textContent = '▶ Послушать выбранный аккорд';
            setChordPreviewStatus(`Аккорд ${chord} прозвучал. Можно послушать ещё раз.`);
        }, durationMs);
    } catch (error) {
        if (request !== chordPreviewGeneration) return;
        stopChordPreview();
        setChordPreviewStatus(`Не удалось воспроизвести аккорд: ${error.message || 'ошибка звука'}.`);
    }
}

window.GuitarAudioPreview = playChordPreview;

async function playTargetNote() {
    if (performanceRecorder?.state === 'recording') {
        lessonStatus.textContent = 'Сначала останови запись, потом включай пример.';
        return;
    }
    if (livePracticeActive) stopLivePractice();
    stopChordPreview();
    stopTargetNote();
    stopLessonTrack();
    performanceAudio.pause();
    const step = lessonSteps[lessonStepIndex];
    if (!step || step.mode === 'fragment') return;
    updateLessonFlow('listen');
    try {
        const context = await getReferenceAudioContext();
        let sample = null;
        try { sample = await loadGuitarSample(step.stringIndex, context); } catch (error) {
            console.warn('Target sample unavailable, using synthesized fallback.', error);
        }
        const noteDuration = Math.min(1.5, sample?.duration || 1.1);
        lockMicrophoneForPlayback('target-note', (noteDuration + 0.05) * 1000, 'Слушай пример ноты — он не засчитывается как сыгранная струна.');
        targetPlaybackNode = await scheduleLessonTone(step.midi, context.currentTime + 0.05, noteDuration, sample ? step.stringIndex : null, step.pitchRatio, 1, getStringMidi(selectedSongData, step.stringIndex));
        targetPlaybackTimer = window.setTimeout(() => {
            targetPlaybackTimer = null;
            targetPlaybackNode = null;
            unlockMicrophoneAfterPlayback('target-note', 350);
        }, noteDuration * 1000);
    } catch (error) {
        lessonStatus.textContent = `Звук не запустился: ${error.message || 'браузер заблокировал аудио'}. Нажми кнопку ещё раз.`;
    }
}

function stopTargetNote() {
    if (targetPlaybackTimer !== null) {
        window.clearTimeout(targetPlaybackTimer);
        targetPlaybackTimer = null;
    }
    if (targetPlaybackNode) {
        try { targetPlaybackNode.stop(); } catch { /* The reference note may have ended. */ }
        targetPlaybackNode = null;
    }
    cancelMicrophonePlaybackLock('target-note', 250);
}

function stopLessonTrack() {
    const wasPlaying = lessonPlaybackNodes.length > 0;
    if (lessonPlaybackTimer !== null) {
        window.clearTimeout(lessonPlaybackTimer);
        lessonPlaybackTimer = null;
    }
    lessonPlaybackNodes.forEach(node => {
        try { node.stop(); } catch { /* The note may already have ended. */ }
    });
    lessonPlaybackNodes = [];
    if (lessonPlaybackVisualTimer !== null) {
        window.clearInterval(lessonPlaybackVisualTimer);
        lessonPlaybackVisualTimer = null;
    }
    lessonPlaybackTimeline = [];
    lessonLivePlayback.hidden = true;
    cancelMicrophonePlaybackLock('lesson-track', 250);
    playLessonTrackButton.textContent = 'Послушать часть целиком';
    if (wasPlaying && lessonActive && !livePracticeActive) renderLessonStep();
}

function scheduleCountInClick(context, time, accent = false) {
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(accent ? 1320 : 920, time);
    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.exponentialRampToValueAtTime(accent ? 0.16 : 0.1, time + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.055);
    oscillator.connect(gain).connect(context.destination);
    oscillator.start(time);
    oscillator.stop(time + 0.06);
    return oscillator;
}

function updateLessonPlaybackVisuals() {
    if (!lessonPlaybackTimeline.length || !referenceAudioContext) return;
    const beat = (referenceAudioContext.currentTime - lessonPlaybackStartTime) / lessonPlaybackBeatDuration;
    if (beat < 0) {
        const countInEighth = Math.max(0, Math.min(3, Math.floor((beat + 2) * 2)));
        lessonBeatPips.forEach((pip, index) => {
            pip.hidden = index >= 4;
            pip.classList.toggle('passed', index < countInEighth);
            pip.classList.toggle('current', index === countInEighth);
        });
        lessonPlaybackBar.textContent = 'Вступление';
        lessonPlaybackChord.textContent = `Приготовься · ${Math.max(1, Math.ceil(-beat))}`;
        lessonPlaybackMeter.style.width = '0%';
        return;
    }
    const timelineIndex = lessonPlaybackTimeline.findIndex(item => beat >= item.startBeat && beat < item.startBeat + item.beats);
    if (timelineIndex < 0) return;
    const item = lessonPlaybackTimeline[timelineIndex];
    const next = lessonPlaybackTimeline[timelineIndex + 1];
    const chordProgress = (beat - item.startBeat) / item.beats;
    const subdivisions = Math.min(lessonBeatPips.length, Math.max(1, Math.round(item.beats * 2)));
    liveBeatIndex = Math.min(subdivisions - 1, Math.floor(chordProgress * subdivisions));
    lessonBeatPips.forEach((pip, index) => {
        pip.hidden = index >= subdivisions;
        pip.classList.toggle('passed', index < liveBeatIndex);
        pip.classList.toggle('current', index === liveBeatIndex);
    });
    lessonPlaybackBar.textContent = `${timelineIndex + 1} / ${lessonPlaybackTimeline.length} · доля ${Math.min(item.beats, Math.floor((beat - item.startBeat) % item.beats) + 1)}`;
    lessonPlaybackChord.textContent = item.chord;
    lessonPlaybackMeter.style.width = `${Math.max(0, Math.min(100, chordProgress * 100))}%`;
    const lessonChordDiagram = document.getElementById('lessonChordDiagram');
    if (lessonChordName.textContent !== item.chord || !lessonChordDiagram.firstElementChild) {
        lessonChordName.textContent = item.chord;
        drawChord(item.chord, lessonChordDiagram);
    }
    const nextLabel = next ? `ДАЛЕЕ · ${next.chord}` : 'КОНЕЦ ЧАСТИ';
    if (lessonNextChordPreview.textContent !== nextLabel) lessonNextChordPreview.textContent = nextLabel;
}

function stopLivePractice() {
    livePracticeActive = false;
    if (livePracticeInterval !== null) {
        window.clearInterval(livePracticeInterval);
        livePracticeInterval = null;
    }
    if (liveStepAdvanceTimer !== null) {
        window.clearTimeout(liveStepAdvanceTimer);
        liveStepAdvanceTimer = null;
    }
    livePracticeButton.textContent = '▶ Играть в темпе';
    livePracticeButton.classList.remove('active');
    lessonNextButton.hidden = false;
    if (!lessonPlaybackNodes.length) lessonLivePlayback.hidden = true;
}

function updateLivePracticeBeat() {
    if (!livePracticeActive) return;
    livePracticeBeatCount += 1;
    if (livePracticeBeatCount <= 4) {
        const pipIndex = Math.min(3, livePracticeBeatCount - 1);
        lessonPlaybackBar.textContent = 'ПРИГОТОВЬСЯ';
        lessonPlaybackChord.textContent = `Старт через ${Math.max(1, Math.ceil((5 - livePracticeBeatCount) / 2))}`;
        lessonBeatPips.forEach((pip, index) => {
            pip.hidden = index >= 4;
            pip.classList.toggle('passed', index < pipIndex);
            pip.classList.toggle('current', index === pipIndex);
        });
        lessonPlaybackMeter.style.width = `${(livePracticeBeatCount / 4) * 100}%`;
        return;
    }
    const subdivisions = selectedSongData?.meter === '6/8' ? 6 : 8;
    const elapsedEighths = livePracticeBeatCount - 5;
    const position = elapsedEighths % subdivisions;
    const bar = Math.floor(elapsedEighths / subdivisions) + 1;
    const step = lessonSteps[lessonStepIndex];
    const activeChord = step?.chord || '✓';
    const activeGroup = step?.chordIndex ?? step?.index;
    const nextChord = lessonSteps.slice(lessonStepIndex + 1).find(item => (item.chordIndex ?? item.index) !== activeGroup)?.chord;
    lessonPlaybackBar.textContent = `${bar}-й такт · доля ${Math.floor(position / (selectedSongData?.meter === '6/8' ? 1 : 2)) + 1}`;
    lessonPlaybackChord.textContent = `${activeChord}${nextChord ? `  →  ${nextChord}` : ''}`;
    lessonBeatPips.forEach((pip, index) => {
        pip.hidden = index >= subdivisions;
        pip.classList.toggle('passed', index < position);
        pip.classList.toggle('current', index === position);
    });
    lessonPlaybackMeter.style.width = `${((position + 1) / subdivisions) * 100}%`;
    if (step) {
        lessonChordName.textContent = step.chord;
        lessonNextChordPreview.textContent = nextChord ? `ДАЛЕЕ · ${nextChord}` : 'КОНЕЦ ЧАСТИ';
    }
}

function startLivePractice() {
    if (livePracticeActive) {
        stopLivePractice();
        lessonStatus.textContent = 'Live-урок на паузе. Продолжи, когда будешь готов.';
        return;
    }
    if (performanceRecorder?.state === 'recording') {
        lessonStatus.textContent = 'Останови запись в студии перед запуском live-урока.';
        return;
    }
    if (lessonStepIndex >= lessonSteps.length) {
        lessonStatus.textContent = 'Этот фрагмент уже пройден. Нажми «Начать сначала», чтобы сыграть его ещё раз.';
        return;
    }
    stopChordPreview();
    stopLessonTrack();
    stopTargetNote();
    performanceAudio.pause();
    const bpm = (selectedSongData?.tempo || tempo) * lessonTempoPercent / 100;
    const eighthDuration = 30000 / bpm;
    livePracticeActive = true;
    livePracticeBeatCount = 0;
    lessonLivePlayback.hidden = false;
    livePracticeButton.innerHTML = 'Ⅱ Пауза урока <span>LIVE</span>';
    livePracticeButton.classList.add('active');
    lessonNextButton.hidden = lessonMode === 'note';
    lessonStatus.textContent = microphoneStream
        ? `Счёт на два удара — приготовься сыграть ${lessonSteps[lessonStepIndex]?.chord || ''}. Темп ${Math.round(bpm)} BPM, звук отсчёта выключен, чтобы микрофон слышал только гитару.`
        : 'Live-ритм запущен. Включи микрофон, чтобы приложение подтверждало ноты автоматически.';
    updateLessonFlow(microphoneStream ? 'play' : 'listen');
    updateLivePracticeBeat();
    playMetronomeTick(true);
    livePracticeInterval = window.setInterval(updateLivePracticeBeat, eighthDuration);
}

async function playLessonTrack() {
    if (lessonPlaybackNodes.length) {
        stopLessonTrack();
        return;
    }
    stopChordPreview();
    const section = selectedSongData?.guide?.sections?.[Number(lessonSectionSelect.value)];
    const chords = section?.chords || lessonSteps.map(step => step.chord).filter(Boolean);
    if (!chords.length) return;
    if (performanceRecorder?.state === 'recording') {
        lessonStatus.textContent = 'Останови запись перед воспроизведением сопровождения.';
        return;
    }
    if (livePracticeActive) stopLivePractice();
    stopTargetNote();
    performanceAudio.pause();
    try {
        const context = await getReferenceAudioContext();
        const events = [];
        const capo = section?.capo ?? 0;
        const pitchRatio = (selectedSongData.referenceAHz || 440) / 440;
        const playbackTempo = (selectedSongData.tempo || tempo) * lessonTempoPercent / 100;
        const beatDuration = 60 / playbackTempo;
        const beatsPerChord = selectedSongData.beatsPerChord || 4;
        const pattern = selectedSongData.strumPattern || (beatsPerChord === 3
            ? [{ beat: 0, up: false }, { beat: 0.5, up: true }, { beat: 1, up: false }, { beat: 1.5, up: true }, { beat: 2, up: false }, { beat: 2.5, up: true }]
            : [{ beat: 0, up: false }, { beat: 0.5, up: true }, { beat: 1, up: false }, { beat: 1.5, up: true }, { beat: 2, up: false }, { beat: 2.5, up: true }, { beat: 3, up: false }, { beat: 3.5, up: true }]);
        let beatCursor = 0;
        lessonPlaybackTimeline = [];
        chords.forEach((chord, chordIndex) => {
            const fingering = window.GuitarChords?.requireShape(chord)?.frets;
            const chordBeats = section?.chordBeats?.[chordIndex] || beatsPerChord;
            lessonPlaybackTimeline.push({ chord, startBeat: beatCursor, beats: chordBeats });
            if (fingering) {
                for (let barOffset = 0; barOffset < chordBeats; barOffset += beatsPerChord) {
                    pattern.filter(stroke => stroke.beat + barOffset < chordBeats).forEach(stroke => {
                        const playableStrings = fingering.map((fret, stringIndex) => ({ fret, stringIndex }))
                            .filter(string => string.fret !== null && (!stroke.up || string.stringIndex > 0));
                        if (stroke.up) playableStrings.reverse();
                        playableStrings.forEach((string, strumIndex) => {
                            const accent = stroke.beat === 0 && barOffset === 0;
                            events.push({
                                midi: STANDARD_OPEN_STRING_MIDI[string.stringIndex] + string.fret + capo,
                                pitchRatio,
                                stringIndex: string.stringIndex,
                                velocity: stroke.up ? 0.34 : (accent ? 0.58 : 0.46),
                                offset: (beatCursor + barOffset + stroke.beat) * beatDuration + strumIndex * 0.014
                            });
                        });
                    });
                }
            } else {
                throw new Error(`Для аккорда ${chord} ещё нет аппликатуры.`);
            }
            // Bass pulse keeps the progression grounded instead of making every beat sound like the same chord hit.
            const bassString = fingering.findIndex(fret => fret !== null);
            if (bassString >= 0) {
                const bassMidi = STANDARD_OPEN_STRING_MIDI[bassString] + fingering[bassString] + capo;
                [0, Math.max(1, chordBeats / 2)].filter((value, index, values) => value < chordBeats && values.indexOf(value) === index).forEach((beatOffset, pulseIndex) => {
                    events.push({
                        midi: bassMidi,
                        pitchRatio,
                        stringIndex: bassString,
                        velocity: pulseIndex === 0 ? 0.62 : 0.38,
                        duration: beatDuration * 0.9,
                        offset: (beatCursor + beatOffset) * beatDuration - 0.04
                    });
                });
            }
            beatCursor += chordBeats;
        });
        if (!events.length) throw new Error('В этой части есть аккорд без схемы аппликатуры.');
        await Promise.all([...new Set(events.map(event => event.stringIndex))].map(index =>
            loadGuitarSample(index, context).catch(error => {
                console.warn(`Sample ${guitarSampleKeys[index]} unavailable; this part will use synth fallback.`, error);
                return null;
            })
        ));
        const countInBeats = 2;
        const countInDuration = countInBeats * beatDuration;
        const countInStart = context.currentTime + 0.08;
        scheduleCountInClick(context, countInStart, true);
        scheduleCountInClick(context, countInStart + beatDuration, false);
        const start = countInStart + countInDuration;
        lessonPlaybackStartTime = start;
        lessonPlaybackBeatDuration = beatDuration;
        events.forEach(event => { event.at = start + event.offset; });
        lessonPlaybackNodes = await Promise.all(events.map(event => scheduleLessonTone(event.midi, event.at, event.duration || Math.max(0.65, beatDuration * 1.15), event.stringIndex, event.pitchRatio, event.velocity, getStringMidi(selectedSongData, event.stringIndex))));
        lessonPlaybackNodes = lessonPlaybackNodes.filter(Boolean);
        playLessonTrackButton.textContent = 'Остановить воспроизведение';
        playLessonTrackButton.disabled = false;
        lessonLivePlayback.hidden = false;
        lessonStatus.textContent = `Счёт на два удара, затем весь раздел целиком · ${Math.round(playbackTempo)} BPM · ${selectedSongData.meter}. Микрофон не засчитывает звучание сопровождения.`;
        lockMicrophoneForPlayback('lesson-track', (countInDuration + beatCursor * beatDuration) * 1000 + 450, 'Играет учебное сопровождение — микрофон не засчитывает звук из динамика.');
        lessonPlaybackVisualTimer = window.setInterval(updateLessonPlaybackVisuals, 60);
        const playbackNodes = lessonPlaybackNodes;
        lessonPlaybackTimer = window.setTimeout(() => {
            if (lessonPlaybackNodes === playbackNodes) stopLessonTrack();
        }, (countInDuration + beatCursor * beatDuration) * 1000 + 550);
    } catch (error) {
        stopLessonTrack();
        lessonStatus.textContent = error.message || 'Не удалось сыграть пример.';
    }
}

function handleLessonPitch(cents, detectedMidi) {
    if (lessonMode !== 'note' || !lessonActive || !lessonSteps[lessonStepIndex] || lessonStepPassed) return;
    if (Math.abs(cents) <= 30) {
        lessonCorrectFrames += 1;
        if (lessonCorrectFrames >= 3) {
            lessonStepPassed = true;
            updateLessonFlow('done');
            drawChord(lessonSteps[lessonStepIndex].chord, document.getElementById('lessonChordDiagram'), lessonSteps[lessonStepIndex].stringIndex, true);
            updateLessonStringProgress(lessonSteps[lessonStepIndex]);
            lessonStatus.classList.add('correct');
            lessonFrequencyLine?.setAttribute('data-state', 'correct');
            lessonNextButton.disabled = false;
            const nextStep = lessonSteps[lessonStepIndex + 1];
            lessonNextButton.textContent = !nextStep
                ? 'Завершить урок'
                : nextStep.chordIndex === lessonSteps[lessonStepIndex].chordIndex
                    ? 'Верно · следующая струна'
                    : 'Верно · следующий аккорд';
            lessonStatus.textContent = `Верно! Это ${midiToNote(detectedMidi)} · ${Math.round(cents)} центов от цели.`;
            if (livePracticeActive && lessonMode === 'note') {
                const beatMs = Math.max(2000, 120000 / ((selectedSongData?.tempo || tempo) * lessonTempoPercent / 100));
                lessonStatus.textContent += ' Следующая струна появится после двух счётов.';
                liveStepAdvanceTimer = window.setTimeout(advanceLesson, beatMs);
            }
        } else {
            lessonStatus.textContent = 'Похоже на нужную ноту… сыграй её ещё раз, чтобы подтвердить.';
        }
    } else {
        lessonCorrectFrames = 0;
        updateLessonFlow('check');
        lessonStatus.classList.remove('correct');
        lessonFrequencyLine?.setAttribute('data-state', 'wrong');
        lessonStatus.textContent = `Слышу ${midiToNote(detectedMidi)} — нужна ${midiToNote(lessonSteps[lessonStepIndex].midi)}.`;
    }
}

function playMetronomeTick(accent = false) {
    getReferenceAudioContext().then(context => {
        const oscillator = context.createOscillator();
        const gain = context.createGain();
        oscillator.type = 'sine';
        oscillator.frequency.value = accent ? 1320 : 920;
        gain.gain.setValueAtTime(0.0001, context.currentTime);
        gain.gain.exponentialRampToValueAtTime(accent ? 0.18 : 0.11, context.currentTime + 0.004);
        gain.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + 0.055);
        oscillator.connect(gain).connect(context.destination);
        oscillator.start();
        oscillator.stop(context.currentTime + 0.06);
    }).catch(() => { metronomeBeat.textContent = 'Звук недоступен в этом браузере'; });
}

function setTempo(value) {
    tempo = Math.max(40, Math.min(200, Number(value)));
    tempoValue.textContent = String(tempo);
    tempoSlider.value = String(tempo);
    if (metronomeTimer) {
        window.clearInterval(metronomeTimer);
        metronomeTimer = window.setInterval(tickMetronome, 60000 / tempo);
    }
}

function tickMetronome() {
    metronomeBeat = (metronomeBeat % 4) + 1;
    metronomeBeatLabel.textContent = `Доля ${metronomeBeat} · такт 4/4`;
    playMetronomeTick(metronomeBeat === 1);
}

function startMetronome() {
    const wasRunning = Boolean(metronomeTimer);
    if (metronomeTimer) window.clearInterval(metronomeTimer);
    metronomeTimer = null;
    if (!wasRunning) {
        metronomeBeat = 0;
        tickMetronome();
        metronomeTimer = window.setInterval(tickMetronome, 60000 / tempo);
        metronomeToggle.textContent = 'Остановить';
    } else {
        metronomeToggle.textContent = 'Запустить';
        metronomeBeatLabel.textContent = 'Готов к отсчёту';
    }
}

function setGuideChord(index) {
    if (!guideSongData?.guide) return;
    const chords = getActiveGuideChords();
    visibleGuideChordIndex = Math.max(0, Math.min(index, chords.length - 1));
    const chord = guideEvents[visibleGuideChordIndex]?.chord || chords[visibleGuideChordIndex];
    const upcomingChord = guideEvents[visibleGuideChordIndex + 1]?.chord || chords[visibleGuideChordIndex + 1];
    currentChord.textContent = chord;
    nextChord.textContent = upcomingChord
        ? `Следом: ${upcomingChord}`
        : 'Последний аккорд фрагмента';
    guideLiveInstruction.textContent = `Сыграй ${chord}. Схема показывает аппликатуру и номера пальцев.`;
    drawChord(chord);
    updateSequenceHighlight();
    updateGuideTimeline();
    document.querySelector('.guide-live-stage')?.classList.remove('cue-change');
    requestAnimationFrame(() => document.querySelector('.guide-live-stage')?.classList.add('cue-change'));
}

function updateGuideFromAudio() {
    if (!guideSongData?.guide || calibrationActive || guideEvents.length === 0) return;
    let activeIndex = guideAudio.currentTime >= guideEvents[0].time ? 0 : -1;
    for (let index = 1; index < guideEvents.length; index += 1) {
        if (guideAudio.currentTime >= guideEvents[index].time) activeIndex = index;
        else break;
    }
    if (activeIndex !== guideEventIndex) {
        guideEventIndex = activeIndex;
        guideLivePitchFrames = 0;
        guideLiveWrongFrames = 0;
        guideLastWrongMidi = null;
        guideFeedbackUntil = 0;
        setGuideChord(activeIndex < 0 ? 0 : activeIndex);
        if (activeIndex >= 0) {
            const upcoming = guideEvents[activeIndex + 1]?.chord;
            showGuideCoach(`Теперь ${guideEvents[activeIndex].chord}`, upcoming ? `Смени аккорд на ${guideEvents[activeIndex].chord}. Следующим будет ${upcoming}.` : `Последний аккорд этой части — ${guideEvents[activeIndex].chord}.`, 'cue');
        }
        renderGuideTimelineMarkers();
    }
}

function beginGuideLearningSession() {
    guideLearningScored = false;
    guideSessionResults = guideEvents.map(() => ({ matched: false, matchedNote: '', mistakes: [] }));
    guideLivePitchFrames = 0;
    guideLiveWrongFrames = 0;
    guideLastWrongMidi = null;
    guideFeedbackUntil = 0;
    guideReviewSummary.hidden = true;
}

function handleGuideLivePitch(frequency) {
    if (!guideLearningActive || guideAudio.paused || guideEventIndex < 0 || !guideEvents[guideEventIndex]) return;
    if (!guideHeadphonesToggle.checked) {
        guidePitchStatus.textContent = 'Для проверки надень наушники и отметь переключатель выше';
        guideLiveInstruction.textContent = 'Запись играет, но микрофон не оценивает ноты без наушников.';
        showGuideCoach('Надень наушники', 'Так микрофон будет слышать гитару, а не музыку из динамика.', 'help');
        return;
    }
    guideLearningScored = true;
    const chord = guideEvents[guideEventIndex].chord;
    const fingering = window.GuitarChords?.requireShape(chord)?.frets;
    if (!fingering) {
        guidePitchStatus.textContent = `Не нашёл схему аккорда ${chord}`;
        return;
    }
    const pitchRatio = (guideSongData?.referenceAHz || 440) / 440;
    const detectedMidi = 69 + (12 * Math.log2(frequency / 440));
    const expected = fingering.map((fret, stringIndex) => fret === null ? null : ({
        midi: STANDARD_OPEN_STRING_MIDI[stringIndex] + fret + (selectedCapo || 0) + (12 * Math.log2(pitchRatio)),
        stringIndex
    })).filter(Boolean);
    let closest = null;
    expected.forEach(item => {
        const noteInNearestOctave = item.midi + 12 * Math.round((detectedMidi - item.midi) / 12);
        const cents = (detectedMidi - noteInNearestOctave) * 100;
        if (!closest || Math.abs(cents) < Math.abs(closest.cents)) closest = { ...item, cents };
    });
    if (!closest) return;
    guideDetectedNote.textContent = midiToNote(detectedMidi);
    const result = guideSessionResults[guideEventIndex];
    if (Math.abs(closest.cents) <= 48) {
        guideLiveWrongFrames = 0;
        guideLastWrongMidi = null;
        guideLivePitchFrames += 1;
        guidePitchStatus.textContent = guideLivePitchFrames >= 3
            ? `Подходит к ${chord} · ${Math.round(closest.cents)} центов ✓`
            : `Слышу ${midiToNote(detectedMidi)} · сверяю с ${chord}…`;
        if (guideLivePitchFrames >= 3 && result && !result.matched) {
            result.matched = true;
            result.matchedNote = midiToNote(detectedMidi);
            drawChord(chord, chordDiagram, closest.stringIndex, true);
            guideLiveInstruction.textContent = `Да, ${midiToNote(detectedMidi)} входит в ${chord}. Держи форму — скоро смена.`;
            showGuideCoach('Хорошо, эту ноту услышал', `${midiToNote(detectedMidi)} подходит к аккорду ${chord}. Держи форму до следующей подсказки.`, 'correct');
            guideFeedbackUntil = performance.now() + 1500;
        }
        return;
    }
    guideLivePitchFrames = 0;
    guideLiveWrongFrames += 1;
    guidePitchStatus.textContent = `${midiToNote(detectedMidi)} · проверь аккорд ${chord}`;
    if (guideLiveWrongFrames >= 4) {
        if (result && guideLastWrongMidi !== Math.round(detectedMidi)) {
            result.mistakes.push(midiToNote(detectedMidi));
            guideLastWrongMidi = Math.round(detectedMidi);
            drawChord(chord, chordDiagram, closest.stringIndex);
            const targetString = 6 - closest.stringIndex;
            guideLiveInstruction.textContent = `Проверь ${targetString}-ю струну в ${chord} и сыграй ноту с подсвеченной схемы.`;
            showGuideCoach(`Слышу ${midiToNote(detectedMidi)} — проверь`, `Сверь палец и лад на схеме. Подсвеченная струна показывает, где я услышал звук.`, 'help');
            guideFeedbackUntil = performance.now() + 1700;
        }
    }
}

function showGuideReview() {
    setGuideStep('review');
    guideReviewList.replaceChildren();
    const chordsCount = guideEvents.length;
    const correctCount = guideSessionResults.filter(result => result.matched).length;
    const mistakeCount = guideSessionResults.filter(result => result.mistakes.length > 0).length;
    guideReviewScore.textContent = guideLearningScored
        ? `${correctCount} из ${chordsCount} подсказок совпали по ноте`
        : 'Запись прослушана';
    if (!guideLearningScored) {
        guideReviewCaption.textContent = 'Чтобы приложение отмечало ноты и ошибки, включи микрофон и слушай запись в наушниках.';
        guideReviewSummary.hidden = false;
        return;
    }
    guideReviewCaption.textContent = mistakeCount
        ? `Нашёл места для повтора: ${mistakeCount}. Разбери их медленно и пройди ещё раз.`
        : correctCount === chordsCount
            ? 'Отлично: микрофон услышал ноты из всех отмеченных аккордов.'
            : 'Некоторые смены прошли без подтверждённой ноты. Повтори их по схеме ниже.';
    guideSessionResults.forEach((result, index) => {
        if (result.matched && result.mistakes.length === 0) return;
        const item = document.createElement('li');
        const event = guideEvents[index];
        const heard = result.mistakes.length ? ` · услышал: ${[...new Set(result.mistakes)].join(', ')}` : '';
        item.textContent = `${formatGuideTime(event.time)} · ${event.chord} — ${result.matched ? 'нашёл ноту аккорда' : 'нужно повторить аппликатуру'}${heard}`;
        guideReviewList.append(item);
    });
    if (!guideReviewList.childElementCount) {
        const item = document.createElement('li');
        item.textContent = 'Ошибок нет — хороший проход!';
        guideReviewList.append(item);
    }
    guideReviewSummary.hidden = false;
    guideReviewSummary.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
}

function persistGuideEvents() {
    if (!guideSongData || !guideAudioKey) return;
    try {
        localStorage.setItem(getCalibrationStorageKey(), JSON.stringify({ audioKey: guideAudioKey, events: guideEvents }));
        guideCalibrationHint.textContent = 'Метки сохранены для этой записи';
        guideCalibration.open = false;
        renderGuideTimelineMarkers();
    } catch {
        guideStatus.textContent = 'Не удалось сохранить разметку в этом браузере.';
    }
}

function startCalibration() {
    if (!guideSongData?.guide || !guideAudioKey) return;
    if (!guideAudio.paused) guideAudio.pause();
    calibrationActive = true;
    guideLearningActive = false;
    calibrationIndex = 0;
    const chords = getActiveGuideChords();
    guideEvents = [{ time: guideAudio.currentTime, chord: chords[0] }];
    guideEventIndex = 0;
    setGuideChord(0);
    renderGuideTimelineMarkers();
    calibrateButton.disabled = true;
    markChordButton.disabled = false;
    markChordButton.textContent = `Следующий: ${chords[1] || 'готово'}`;
    guideStatus.textContent = `Слушай запись. Как только услышишь ${chords[1] || 'следующий аккорд'}, нажми «Сменился аккорд».`;
    guideCoachTitle.textContent = 'Отмечаем аккорды вместе';
    setGuideStep('prepare');
    guideAudio.play().catch(() => {
        guideStatus.textContent = 'Нажми Play на аудиозаписи, затем продолжи разметку.';
    });
}

function markNextChord() {
    if (!calibrationActive || !guideSongData?.guide) return;
    const chords = getActiveGuideChords();
    calibrationIndex += 1;
    if (calibrationIndex >= chords.length) {
        calibrationActive = false;
        markChordButton.disabled = true;
        markChordButton.textContent = 'Разметка готова';
        calibrateButton.disabled = false;
        calibrateButton.textContent = 'Переразметить подсказки';
        persistGuideEvents();
        guideAudio.pause();
        guideAudio.currentTime = guideEvents[0]?.time || 0;
        guideEventIndex = guideEvents.length - 1;
        showGuideCoach('Метки готовы', `Отмечено ${guideEvents.length} аккордов. Теперь включи микрофон и нажми Play.`, 'correct');
        updateGuideFromAudio();
        return;
    }

    const chord = chords[calibrationIndex];
    guideEvents.push({ time: guideAudio.currentTime, chord });
    guideEventIndex = calibrationIndex;
    setGuideChord(calibrationIndex);
    renderGuideTimelineMarkers();
    if (calibrationIndex === chords.length - 1) {
        calibrationActive = false;
        markChordButton.disabled = true;
        markChordButton.textContent = 'Разметка готова';
        calibrateButton.disabled = false;
        calibrateButton.textContent = 'Переразметить подсказки';
        persistGuideEvents();
        guideAudio.pause();
        guideAudio.currentTime = guideEvents[0]?.time || 0;
        guideEventIndex = guideEvents.length - 1;
        showGuideCoach('Метки готовы', `Отмечено ${guideEvents.length} аккордов. Теперь включи микрофон и нажми Play.`, 'correct');
        updateGuideFromAudio();
        return;
    }
    markChordButton.textContent = calibrationIndex + 1 < chords.length
        ? `Следующий: ${chords[calibrationIndex + 1]}`
        : 'Последняя смена';
    guideStatus.textContent = `Отмечено ${calibrationIndex + 1} из ${chords.length} аккордов · сейчас ${chord}`;
}

openGuideButton.addEventListener('click', () => startSongLesson(false, true));
openSyncGuideButton.addEventListener('click', () => startSongLesson());
tunerBackButton.addEventListener('click', () => showScreen('songsScreen'));
document.getElementById('lessonBack').addEventListener('click', () => {
    lessonActive = false;
    showScreen('tunerScreen');
});
lessonNextButton.addEventListener('click', advanceLesson);
document.getElementById('lessonRestartButton').addEventListener('click', () => {
    lessonStepIndex = 0;
    lessonActive = true;
    renderLessonStep();
});
document.querySelectorAll('.lesson-mode').forEach(button => button.addEventListener('click', () => {
    document.querySelectorAll('.lesson-mode').forEach(option => {
        const active = option === button;
        option.classList.toggle('active', active);
        option.setAttribute('aria-pressed', String(active));
    });
    lessonMode = button.dataset.mode;
    if (livePracticeActive) stopLivePractice();
    if (selectedSongData && !document.getElementById('lessonScreen').hidden) startSongLesson(true);
}));
lessonSectionSelect.addEventListener('change', () => {
    if (selectedSongData && !document.getElementById('lessonScreen').hidden) {
        if (livePracticeActive) stopLivePractice();
        selectedCapo = selectedSongData.guide.sections?.[Number(lessonSectionSelect.value)]?.capo ?? 0;
        updateSongSetup(selectedSongData);
        lessonSteps = buildLessonSteps(selectedSongData);
        lessonStepIndex = 0;
        renderLessonStep();
    }
});
lessonTempoSlider.addEventListener('input', () => {
    if (selectedSongData) selectedSongData.trainingTempoPercent = Number(lessonTempoSlider.value);
    updateLessonTempoLabel();
});
document.getElementById('lessonOpenSyncGuide').addEventListener('click', openSongGuide);
listenTargetButton.addEventListener('click', playTargetNote);
playLessonTrackButton.addEventListener('click', playLessonTrack);
livePracticeButton.addEventListener('click', startLivePractice);
recordPerformanceButton.addEventListener('click', togglePerformanceRecording);
playPerformanceButton.addEventListener('click', togglePerformancePlayback);
document.getElementById('openPerformanceDialog').addEventListener('click', () => {
    if (typeof performanceDialog.show === 'function') performanceDialog.show();
    else performanceDialog.setAttribute('open', '');
});
document.getElementById('closePerformanceDialog').addEventListener('click', () => {
    if (performanceRecorder?.state === 'recording') performanceRecorder.stop();
    performanceDialog.close?.();
    performanceDialog.removeAttribute('open');
});
performanceDialog.addEventListener('click', event => {
    if (event.target === performanceDialog) {
        if (performanceRecorder?.state === 'recording') performanceRecorder.stop();
        performanceDialog.close?.();
        performanceDialog.removeAttribute('open');
    }
});
performanceAudio.addEventListener('play', () => {
    if (livePracticeActive) stopLivePractice();
    const durationMs = Number.isFinite(performanceAudio.duration) ? performanceAudio.duration * 1000 : 120000;
    lockMicrophoneForPlayback('recording-playback', durationMs + 450, 'Идёт прослушивание записи — урок временно не засчитывает звук из динамика.');
    playPerformanceButton.textContent = '⏸ Пауза записи';
});
performanceAudio.addEventListener('pause', () => {
    unlockMicrophoneAfterPlayback('recording-playback', 400);
    playPerformanceButton.textContent = '▶ Прослушать запись';
});
performanceAudio.addEventListener('ended', () => {
    unlockMicrophoneAfterPlayback('recording-playback', 400);
    playPerformanceButton.textContent = '▶ Прослушать запись';
});
performanceAudio.addEventListener('loadedmetadata', () => {
    if (Number.isFinite(performanceAudio.duration)) {
        performanceStatus.textContent = `Готово · ${Math.round(performanceAudio.duration)} сек · хранится только на устройстве`;
    }
});
guideBack.addEventListener('click', () => showScreen('tunerScreen'));
audioFile.addEventListener('change', () => {
    const file = audioFile.files?.[0];
    if (!file) return;
    guideAudio.pause();
    guideLearningActive = false;
    if (guideObjectUrl) URL.revokeObjectURL(guideObjectUrl);
    guideObjectUrl = URL.createObjectURL(file);
    guideAudioKey = `${file.name}|${file.size}|${file.lastModified}`;
    guideAudio.src = guideObjectUrl;
    guideAudio.load();
    audioFileName.textContent = file.name;
    guidePlayToggle.disabled = false;
    guideRestartButton.disabled = false;
    guideEvents = [];
    guideEventIndex = -1;
    guideFeedbackUntil = 0;
    calibrationActive = false;
    markChordButton.disabled = true;
    markChordButton.textContent = 'Следующий аккорд';
    try {
        const saved = JSON.parse(localStorage.getItem(getCalibrationStorageKey()) || 'null');
        if (saved?.audioKey === guideAudioKey && Array.isArray(saved.events)) guideEvents = saved.events;
    } catch { guideEvents = []; }
    calibrateButton.disabled = false;
    calibrateButton.textContent = guideEvents.length ? 'Переразметить подсказки' : 'Начать разметку';
    guideEventIndex = guideEvents.length ? 0 : -1;
    guideCalibration.open = guideEvents.length === 0;
    guideCalibrationHint.textContent = guideEvents.length ? 'Метки сохранены для этой записи' : 'Один раз для выбранной записи';
    const uploadStatus = guideEvents.length
        ? 'Запись загружена · подсказки уже размечены. Надень наушники, включи микрофон и нажми Play.'
        : 'Шаг 2 · Запись загружена. Разметь моменты смены аккордов один раз.';
    showGuideCoach(guideEvents.length ? 'Запись готова к уроку' : 'Теперь отметим аккорды', uploadStatus);
    guideLiveInstruction.textContent = guideEvents.length
        ? 'Нажми Play — подскажу аккорд сейчас и заранее покажу следующий.'
        : 'Сначала один раз отметь смены аккордов в настройке ниже.';
    guideReviewSummary.hidden = true;
    setGuideChord(0);
    setGuideStep('prepare');
    updateGuideTimeline();
    renderGuideTimelineMarkers();
});
calibrateButton.addEventListener('click', startCalibration);
markChordButton.addEventListener('click', markNextChord);
guideAudio.addEventListener('loadedmetadata', () => {
    updateGuideTimeline();
    renderGuideTimelineMarkers();
    updateGuideRhythm();
});
guideAudio.addEventListener('timeupdate', () => {
    updateGuideFromAudio();
    updateGuideTimeline();
    updateGuideRhythm();
});
guideAudio.addEventListener('seeked', () => {
    updateGuideFromAudio();
    updateGuideTimeline();
    updateGuideRhythm();
});
guideScrubber.addEventListener('input', () => {
    guideAudio.currentTime = Number(guideScrubber.value);
    updateGuideFromAudio();
    updateGuideTimeline();
    updateGuideRhythm();
});
guidePlayToggle.addEventListener('click', () => {
    if (!guideAudio.src) return;
    if (guideAudio.paused) guideAudio.play().catch(() => {
        guideStatus.textContent = 'Не удалось запустить запись. Выбери аудиофайл ещё раз.';
    });
    else guideAudio.pause();
});
guideRestartButton.addEventListener('click', () => {
    guideAudio.currentTime = guideEvents[0]?.time || 0;
    updateGuideFromAudio();
    updateGuideTimeline();
    if (!guideAudio.paused) guideAudio.play().catch(() => {});
});
guideSpeed.addEventListener('change', () => { guideAudio.playbackRate = Number(guideSpeed.value) || 1; });
guideSectionSelect.addEventListener('change', loadGuideSection);
guideEditSetup.addEventListener('click', () => {
    setGuideStep('prepare');
    guideSetupCard.scrollIntoView({ block: 'center', behavior: 'smooth' });
});
guideAudio.addEventListener('play', () => {
    if (!calibrationActive && guideEvents.length) {
        if (!guideLearningActive) beginGuideLearningSession();
        guideLearningActive = true;
        setGuideStep('play');
        guidePlayerHint.textContent = 'Слушай гитару и готовь следующий аккорд по подсказке';
        guideCoachTitle.textContent = 'Играем вместе';
        if (!microphoneStream) guidePitchStatus.textContent = 'Включи микрофон, чтобы получать проверку нот';
        else if (!guideHeadphonesToggle.checked) guidePitchStatus.textContent = 'Отметь наушники — иначе микрофон услышит запись';
        else guidePitchStatus.textContent = 'Слушаю твою гитару · сыграй текущий аккорд';
        updateGuideFromAudio();
    } else if (calibrationActive) {
        guidePlaybackState.textContent = 'РАЗМЕТКА';
    }
    guidePlayToggle.textContent = 'Ⅱ';
    guidePlayToggle.setAttribute('aria-label', 'Пауза');
    if (guideLiveAnimationFrame !== null) window.cancelAnimationFrame(guideLiveAnimationFrame);
    guideLiveAnimationFrame = window.requestAnimationFrame(animateGuidePlayback);
});
guideAudio.addEventListener('pause', () => {
    if (guideLiveAnimationFrame !== null) window.cancelAnimationFrame(guideLiveAnimationFrame);
    guideLiveAnimationFrame = null;
    guidePlayToggle.textContent = '▶';
    guidePlayToggle.setAttribute('aria-label', 'Воспроизвести');
    if (!calibrationActive) guidePlaybackState.textContent = guideAudio.currentTime ? 'ПАУЗА' : 'ГОТОВ';
    updateGuideRhythm();
});
guideHeadphonesToggle.addEventListener('change', () => {
    guidePitchStatus.textContent = guideHeadphonesToggle.checked
        ? microphoneStream ? 'Наушники включены · микрофон слушает гитару' : 'Теперь включи микрофон'
        : 'Надень наушники для проверки без эха записи';
});
guideMicToggle.addEventListener('click', () => {
    if (microphoneStream) stopMicrophone();
    else startMicrophone();
});
document.getElementById('guideReviewAgainButton').addEventListener('click', () => {
    guideReviewSummary.hidden = true;
    guideAudio.currentTime = guideEvents[0]?.time || 0;
    guideAudio.play().catch(() => {
        guideStatus.textContent = 'Нажми Play на аудиоплеере, чтобы пройти запись ещё раз.';
    });
});
guideAudio.addEventListener('ended', () => {
    guidePlaybackState.textContent = 'ЗАПИСЬ ЗАКОНЧИЛАСЬ';
    if (calibrationActive) {
        calibrationActive = false;
        markChordButton.disabled = true;
        calibrateButton.disabled = false;
        guideStatus.textContent = 'Запись закончилась до завершения разметки. Начни разметку заново или выбери более короткий фрагмент.';
    } else if (guideLearningActive) {
        guideLearningActive = false;
        showGuideReview();
    }
});

document.getElementById('toolTunerButton').addEventListener('click', () => showScreen('tunerScreen'));
document.getElementById('lessonsChooseSong')?.addEventListener('click', () => showScreen('songsScreen'));
const GENERAL_LESSONS = {
    hold: ['Как держать гитару', 'Сядь ровно, положи корпус на правое бедро и не зажимай плечи. Левая рука должна свободно двигаться по грифу, а правая — лежать над струнами без напряжения.', 'theory'],
    parts: ['Из чего состоит гитара', 'Корпус усиливает звук, гриф содержит лады, струны дают ноты, а колки помогают настроить инструмент. Номера струн считаются от тонкой первой к толстой шестой.', 'theory'],
    strings: ['Струны и ноты', 'У каждой струны есть своя высота. Сначала настрой гитару, затем играй одну струну и слушай, чтобы звук был ровным и чистым.', 'tuner'],
    chord: ['Что такое аккорд', 'Аккорд — это несколько нот, которые звучат вместе. На схеме вертикальные линии — струны, горизонтальные — лады, а цифры показывают пальцы.', 'theory'],
    clean: ['Как сыграть чисто', 'Поставь пальцы кончиками, не касайся соседних струн и сыграй струны по одной. Если слышен дребезг, поставь палец ближе к металлическому порожку лада.', 'theory'],
    sound: ['Как слушать себя', 'Не торопись. Сначала слушай, звучат ли все нужные струны, затем проверяй ритм и только потом увеличивай скорость.', 'tuner']
};
document.querySelectorAll('[data-general-lesson]').forEach(button => button.addEventListener('click', () => {
    const kind = button.dataset.generalLesson;
    if (GENERAL_LESSONS[kind]) {
        const [title, body] = GENERAL_LESSONS[kind];
        document.getElementById('lessonDetailTitle').textContent = title;
        document.getElementById('lessonDetailBody').textContent = body;
        document.getElementById('lessonDetailAction').onclick = () => {
            document.getElementById('lessonDetailDialog').close?.();
            showScreen(GENERAL_LESSONS[kind][2] === 'tuner' ? 'tunerScreen' : 'theoryScreen');
        };
        document.getElementById('lessonDetailDialog').showModal?.();
    } else if (kind === 'theory') showScreen('theoryScreen');
    else if (kind === 'transitions') selectedSongData ? showScreen('courseScreen') : showScreen('songsScreen');
    else if (kind === 'rhythm') showScreen('toolsScreen');
}));
document.getElementById('lessonDetailClose')?.addEventListener('click', () => document.getElementById('lessonDetailDialog').close?.());
document.getElementById('theoryBack')?.addEventListener('click', () => showScreen('toolsScreen'));
document.getElementById('toolTheoryButton')?.addEventListener('click', () => showScreen('theoryScreen'));

const theoryChordButtons = document.getElementById('theoryChordButtons');
const theoryDiagram = document.getElementById('theoryDiagram');
const theoryStrings = document.getElementById('theoryStrings');
const theoryName = document.getElementById('theoryChordName');
const theorySummary = document.getElementById('theorySummary');
const theoryPractice = document.getElementById('theoryPractice');
const theoryChords = ['Am', 'A', 'C', 'D', 'Dm', 'E', 'Em', 'F', 'G', 'A7', 'Bm', 'F#m', 'C#m', 'D6/9'];
let theorySelectedChord = 'Am';
function renderTheoryChord(chord) {
    const shape = window.GuitarChords?.requireShape(chord); if (!shape) return;
    theorySelectedChord = chord; theoryName.textContent = chord;
    theoryDiagram.replaceChildren(window.GuitarChords.renderChordDiagram(chord, { size: 'large' }));
    const names = ['6-я', '5-я', '4-я', '3-я', '2-я', '1-я'];
    theoryStrings.replaceChildren(...shape.frets.map((fret, index) => {
        const row = document.createElement('div'); row.className = 'theory-string-row';
        const label = document.createElement('strong'); label.textContent = names[index];
        const value = document.createElement('span'); value.textContent = fret === null ? 'не играть' : fret === 0 ? 'открытая' : `лад ${fret} · палец ${shape.fingers?.[index] || '—'}`;
        row.append(label, value); return row;
    }));
    theorySummary.textContent = shape.barre ? `Аккорд ${chord}: используй баррэ на ${shape.barre.fret}-м ладу и прижми остальные струны отдельно.` : `Аккорд ${chord}: сначала поставь пальцы, затем сыграй струны по очереди и проверь, что каждая звучит чисто.`;
    theoryChordButtons.querySelectorAll('button').forEach(button => button.classList.toggle('active', button.dataset.chord === chord));
}
if (theoryChordButtons) {
    theoryChordButtons.replaceChildren(...theoryChords.map(chord => { const button = document.createElement('button'); button.type = 'button'; button.dataset.chord = chord; button.textContent = chord; button.addEventListener('click', () => renderTheoryChord(chord)); return button; }));
    renderTheoryChord(theorySelectedChord);
}
theoryPractice?.addEventListener('click', () => { if (!window.GuitarTraining?.practiceChord(theorySelectedChord)) showScreen('songsScreen'); });
tempoSlider.addEventListener('input', () => setTempo(tempoSlider.value));
tempoDown.addEventListener('click', () => setTempo(tempo - 5));
tempoUp.addEventListener('click', () => setTempo(tempo + 5));
metronomeToggle.addEventListener('click', startMetronome);
const chordLibraryButtons = document.getElementById('chordLibraryButtons');
let selectedLibraryChord = 'Am';
['Am', 'C', 'D', 'Dm', 'E', 'Em', 'F', 'G', 'A', 'Bm', 'F#m', 'C#m'].forEach((chord, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = `chord-library-button${index === 0 ? ' active' : ''}`;
    button.textContent = chord;
    button.addEventListener('click', () => {
        selectedLibraryChord = chord;
        chordLibraryButtons.querySelectorAll('button').forEach(item => item.classList.toggle('active', item === button));
        drawChord(chord, document.getElementById('chordLibraryDiagram'));
    });
    chordLibraryButtons.append(button);
});
drawChord('Am', document.getElementById('chordLibraryDiagram'));
listenChordButton.addEventListener('click', () => {
    const step = lessonSteps[lessonStepIndex];
    if (step?.chord) playChordPreview(step.chord, { capo: step.capo || 0, pitchRatio: step.pitchRatio || 1 });
});
playLibraryChordButton.addEventListener('click', () => playChordPreview(selectedLibraryChord, {
    pitchRatio: (selectedSongData?.referenceAHz || 440) / 440
}));
document.addEventListener('visibilitychange', () => {
    if (document.hidden && metronomeTimer) startMetronome();
});

autoTuneToggle.addEventListener('change', () => {
    if (autoTuneToggle.checked) {
        micStatus.textContent = 'Автоматический выбор струны включён.';
    } else {
        micStatus.textContent = 'Выбери струну на схеме.';
    }
});

function resetReading() {
    detectedNote.textContent = '—';
    centsReading.textContent = 'Ожидаю звук';
    meterNeedle.style.top = '50%';
    meterNeedle.dataset.inTune = 'false';
    tuningDisplay.classList.remove('in-tune');
    document.querySelectorAll('.tuning-peg').forEach(peg => peg.classList.remove('in-tune'));
}

function analyzeMicrophone() {
    if (!microphoneEngine.analyser) return;
    if (performance.now() < microphoneIgnoreUntil) {
        lessonCorrectFrames = 0;
        lessonDetectedNote.textContent = '♪';
        lessonCentsReading.textContent = 'Слушай пример';
        lessonMeterNeedle.style.left = '50%';
        if (lessonActive && !lessonStepPassed && microphonePlaybackLockOwner) {
            lessonStatus.textContent = microphonePlaybackLockOwner.startsWith('recording-playback')
                ? 'Идёт прослушивание записи — урок не засчитывает звук из динамика.'
                : 'Слушай пример — микрофон сейчас не засчитывает звук из динамика.';
        }
        return;
    }
    const frame = microphoneEngine.read();
    if (!frame) return;
    sampleBuffer = frame.samples;
    const result = estimatePitch(frame.samples, frame.sampleRate);
    const chroma = buildChromagram(frame.spectrum, frame.sampleRate);
    if (!result.frequency) {
        tunerInTuneFrames = 0;
        window.GuitarTraining?.onAudioFrame({ midi: null, chroma, attack: frame.attack, rms: frame.rms, reason: result.reason });
        detectedNote.textContent = '—';
        centsReading.textContent = result.reason === 'quiet' ? 'Сыграй выбранную струну' : 'Сыграй одну струну чище';
        lessonDetectedNote.textContent = '—';
        lessonCentsReading.textContent = lessonActive && lessonMode === 'note'
            ? (result.reason === 'quiet' ? 'Жду звук струны' : 'Сыграй одну струну чище')
            : 'Жду звук струны';
        meterNeedle.style.top = '50%';
        lessonMeterNeedle.style.left = '50%';
        lessonFrequencyLine?.setAttribute('data-state', 'waiting');
        lessonFrequencyHistory.push(0);
        if (lessonFrequencyHistory.length > 42) lessonFrequencyHistory.shift();
        if (lessonFrequencyPath) lessonFrequencyPath.setAttribute('d', lessonFrequencyHistory.map((value, index) => `${index ? 'L' : 'M'}${(index / 41) * 220} ${29 - value}`).join(' '));
        if (tuningCheckActive) {
            tuningCheckFrames = 0;
            tuningCheckStatus.textContent = `Жду ${6 - selectedStringIndex}-ю струну · ${midiToTunerNote(getStringMidi(selectedSongData, selectedStringIndex))}. Сыграй только её.`;
        }
        if (guideLearningActive && !guideAudio.paused) {
            guideDetectedNote.textContent = '—';
            guidePitchStatus.textContent = guideHeadphonesToggle.checked ? 'Жду твою гитару · сыграй текущий аккорд' : 'Надень наушники для проверки без эха записи';
        }
        meterNeedle.dataset.inTune = 'false';
        tuningDisplay.classList.remove('in-tune');
        document.querySelectorAll('.tuning-peg').forEach(peg => peg.classList.remove('in-tune'));
        lessonCorrectFrames = 0;
        if (lessonActive && !lessonStepPassed) {
            lessonStatus.classList.remove('correct');
            lessonStatus.textContent = result.reason === 'quiet'
                ? 'Жду звук — сыграй указанную ноту.'
                : 'Сыграй одну струну отдельно, чтобы я услышал ноту.';
        }
        return;
    }

    const lessonStep = lessonActive ? lessonSteps[lessonStepIndex] : null;
    if (lessonStep && !lessonStepPassed) updateLessonFlow('check');
    const pitchRatio = lessonStep?.pitchRatio ?? ((selectedSongData?.referenceAHz || 440) / 440);
    const lessonTargetFrequency = lessonStep ? midiToFrequency(lessonStep.midi) * pitchRatio : 0;
    const detectedFrequency = lessonStep ? correctLessonOctave(sampleBuffer, result.frequency, lessonTargetFrequency, audioContext.sampleRate) : result.frequency;
    const midi = 69 + (12 * Math.log2(detectedFrequency / 440));
    window.GuitarTraining?.onAudioFrame({ midi, chroma, attack: frame.attack, rms: frame.rms, reason: result.reason });
    if (!lessonStep && autoTuneToggle.checked) {
        let closestString = 0;
        let closestDistance = Infinity;
        for (let index = 0; index < 6; index += 1) {
            const distance = Math.abs(midi - getStringMidi(selectedSongData, index));
            if (distance < closestDistance) {
                closestDistance = distance;
                closestString = index;
            }
        }
        if (closestString !== selectedStringIndex) {
            selectedStringIndex = closestString;
            updateStringSelection();
        }
    }

    // Auto mode can change the active string from this very sample, so cents must use the new target.
    const targetMidi = lessonStep?.midi ?? getStringMidi(selectedSongData, selectedStringIndex);
    const targetFrequency = midiToFrequency(targetMidi) * pitchRatio;
    const targetCents = 1200 * Math.log2(detectedFrequency / targetFrequency);
    detectedNote.textContent = midiToTunerNote(midi);
    lessonDetectedNote.textContent = midiToNote(midi);
    if (Math.abs(targetCents) <= 5) centsReading.textContent = 'В строю';
    else if (targetCents < 0) centsReading.textContent = `Ниже цели на ${Math.round(Math.abs(targetCents))} центов`;
    else centsReading.textContent = `Выше цели на ${Math.round(targetCents)} центов`;
    const needleOffset = Math.max(-45, Math.min(45, targetCents));
    meterNeedle.style.top = `${50 - needleOffset * 0.68}%`;
    lessonCentsReading.textContent = Math.abs(targetCents) <= 5
        ? 'Попал в ноту'
        : targetCents < 0 ? `Ниже на ${Math.round(Math.abs(targetCents))} центов` : `Выше на ${Math.round(targetCents)} центов`;
    lessonMeterNeedle.style.left = `${50 + Math.max(-48, Math.min(48, targetCents))}%`;
    if (lessonFrequencyLine) {
        const graphValue = Math.max(-25, Math.min(25, targetCents / 2));
        lessonFrequencyHistory.push(graphValue);
        if (lessonFrequencyHistory.length > 42) lessonFrequencyHistory.shift();
        lessonFrequencyPath?.setAttribute('d', lessonFrequencyHistory.map((value, index) => `${index ? 'L' : 'M'}${(index / 41) * 220} ${29 - value}`).join(' '));
        lessonFrequencyLine.setAttribute('data-state', Math.abs(targetCents) <= 30 ? 'near' : 'wrong');
    }
    if (!lessonStep) tunerInTuneFrames = Math.abs(targetCents) <= 5 ? tunerInTuneFrames + 1 : 0;
    else tunerInTuneFrames = 0;
    const tunerInTune = !lessonStep && tunerInTuneFrames >= 3 && Math.abs(targetCents) <= 5;
    meterNeedle.dataset.inTune = String(lessonStep ? Math.abs(targetCents) <= 30 : tunerInTune);
    tuningDisplay.classList.toggle('in-tune', tunerInTune);
    document.querySelectorAll('.tuning-peg').forEach(peg => peg.classList.toggle('in-tune', tunerInTune && Number(peg.dataset.stringIndex) === selectedStringIndex));
    if (tuningCheckActive) {
        const note = midiToTunerNote(getStringMidi(selectedSongData, selectedStringIndex));
        if (Math.abs(targetCents) <= 5) {
            tuningCheckFrames += 1;
            if (tuningCheckFrames >= 6) advanceTuningCheck();
            else tuningCheckStatus.textContent = `Слышу ${note} · держи ноту ровно… ${tuningCheckFrames}/6`;
        } else {
            tuningCheckFrames = 0;
            tuningCheckStatus.textContent = targetCents < 0
                ? `${6 - selectedStringIndex}-я струна ниже ${note} на ${Math.round(Math.abs(targetCents))} центов · слегка подтяни колок.`
                : `${6 - selectedStringIndex}-я струна выше ${note} на ${Math.round(targetCents)} центов · слегка ослабь колок.`;
        }
    }
    if (lessonStep) handleLessonPitch(targetCents, midi);
    if (guideLearningActive && !guideAudio.paused) handleGuideLivePitch(detectedFrequency);
}

referenceASelect.addEventListener('change', () => {
    if (!selectedSongData) return;
    selectedSongData.referenceAHz = Number(referenceASelect.value);
    updateSongSetup(selectedSongData);
    updateTargetLabel();
    if (!document.getElementById('lessonScreen').hidden) {
        lessonSteps = buildLessonSteps(selectedSongData);
        lessonStepIndex = 0;
        lessonActive = true;
        renderLessonStep();
    }
});
async function startMicrophone() {
    if (!navigator.mediaDevices?.getUserMedia) {
        micStatus.textContent = 'Для микрофона открой Mini App через HTTPS.';
        lessonStatus.textContent = 'Микрофон доступен при открытии приложения по HTTPS.';
        guidePitchStatus.textContent = 'Микрофон доступен при открытии приложения по HTTPS.';
        return;
    }
    micToggle.disabled = true;
    lessonMicToggle.disabled = true;
    guideMicToggle.disabled = true;
    micStatus.textContent = 'Запрашиваю доступ к микрофону…';
    try {
        // WebKit can route all WebAudio to the quiet receiver while the mic is active.
        // Declare capture before getUserMedia and playback after it to keep sound on the loudspeaker.
        setAudioSessionType('play-and-record');
        const input = await microphoneEngine.start();
        setAudioSessionType('playback');
        microphoneStream = input.stream; audioContext = input.context; analyser = input.analyser; sampleBuffer = input.samples;
        analysisTimer = window.setInterval(analyzeMicrophone, 90);
        micToggle.textContent = tuningCheckActive ? 'Остановить настройку' : 'Выключить микрофон';
        lessonMicToggle.textContent = 'Выключить микрофон';
        guideMicToggle.textContent = 'Выключить микрофон';
        micStatus.textContent = 'Микрофон включён · сыграй любую струну';
        guidePitchStatus.textContent = guideLearningActive && !guideAudio.paused
            ? guideHeadphonesToggle.checked ? 'Микрофон слушает гитару · сыграй текущий аккорд' : 'Отметь наушники, чтобы включить проверку нот'
            : guideHeadphonesToggle.checked ? 'Микрофон слушает гитару · нажми Play на записи' : 'Микрофон включён · отметь, что слушаешь в наушниках';
        if (lessonActive && lessonMode === 'note' && !lessonStepPassed) updateLessonFlow('play');
        resetReading();
    } catch (error) {
        stopMicrophone();
        if (error.name === 'NotAllowedError' || error.name === 'SecurityError') {
            micStatus.textContent = 'Разреши доступ к микрофону в Telegram или настройках браузера.';
            lessonStatus.textContent = 'Разреши GuitarRU доступ к микрофону в Telegram или настройках iPhone.';
        } else if (error.name === 'NotFoundError' || error.name === 'DevicesNotFoundError') {
            micStatus.textContent = 'Микрофон не найден. Подключи микрофон и попробуй снова.';
            lessonStatus.textContent = 'Микрофон не найден. Проверь разрешения устройства.';
        } else {
            micStatus.textContent = error.message || 'Не удалось включить микрофон.';
            lessonStatus.textContent = error.message || 'Не удалось включить микрофон.';
        }
        guidePitchStatus.textContent = error.message || 'Не удалось включить микрофон.';
    } finally {
        micToggle.disabled = false;
        lessonMicToggle.disabled = false;
        guideMicToggle.disabled = false;
    }
}
window.GuitarRU = { startMicrophone, stopMicrophone, showScreen };

function stopMicrophone() {
    if (tuningCheckActive) stopTuningCheck(false);
    if (performanceRecorder?.state === 'recording') performanceRecorder.stop();
    if (analysisTimer !== null) {
        window.clearInterval(analysisTimer);
        analysisTimer = null;
    }
    microphoneEngine.stop().catch(() => {});
    setAudioSessionType('playback');
    microphoneStream = null; analyser = null; sampleBuffer = null; audioContext = null;
    micToggle.textContent = 'Включить микрофон';
    lessonMicToggle.textContent = 'Включить микрофон';
    guideMicToggle.textContent = 'Включить прослушивание гитары';
    micToggle.disabled = false;
    micStatus.textContent = 'Микрофон выключен';
    guidePitchStatus.textContent = 'Микрофон выключен';
    if (lessonActive && lessonMode === 'note' && !lessonStepPassed) updateLessonFlow('listen');
    resetReading();
}

function setAudioSessionType(type) {
    const audioSession = navigator.audioSession;
    if (!audioSession || typeof audioSession.type !== 'string') return;
    try { audioSession.type = type; } catch (error) { console.debug('Audio session mode is not configurable here.', error); }
}

micToggle.addEventListener('click', () => {
    if (microphoneStream) stopMicrophone();
    else if (selectedSongData) startTuningCheck();
    else startMicrophone();
});
tunerRestartButton.addEventListener('click', () => startTuningCheck(true));
lessonMicToggle.addEventListener('click', () => {
    if (microphoneStream) stopMicrophone();
    else startMicrophone();
});
search.addEventListener('input', () => renderSongs(search.value));
window.addEventListener('pagehide', () => {
    stopLivePractice();
    stopMicrophone();
    stopLessonTrack();
    if (guideObjectUrl) URL.revokeObjectURL(guideObjectUrl);
    if (performanceRecordingUrl) URL.revokeObjectURL(performanceRecordingUrl);
    if (referenceAudioContext?.state !== 'closed') referenceAudioContext?.close().catch(() => {});
});
renderSongs();
renderStringTargets();
showScreen('songsScreen');
document.getElementById('closeMusicPlayer').addEventListener('click', () => {
    document.getElementById('musicPlayerFrame').src = 'about:blank';
    document.getElementById('musicPlayerPanel').hidden = true;
});
