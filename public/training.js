(() => {
    const $ = (selector) => document.querySelector(selector);
    const courseScreen = $('#courseScreen');
    if (!courseScreen) return;

    const BASE_MIDI = [40, 45, 50, 55, 59, 64];
    const FINGERINGS = {
        A7: [null, 0, 2, 0, 2, 0], Bb: [null, 1, 3, 3, 3, 1], Dm: [null, null, 0, 2, 3, 1],
        Dm7: [null, null, 0, 2, 1, 1], D: [null, null, 0, 2, 3, 2], Gm: [3, 5, 5, 3, 3, 3],
        A: [null, 0, 2, 2, 2, 0], Am: [null, 0, 2, 2, 1, 0], Bm: [null, 2, 4, 4, 3, 2],
        C: [null, 3, 2, 0, 1, 0], 'C#m': [null, 4, 6, 6, 5, 4], E: [0, 2, 2, 1, 0, 0],
        Em: [0, 2, 2, 0, 0, 0], F: [1, 3, 3, 2, 1, 1], 'F#m': [2, 4, 4, 2, 2, 2],
        'C#m*': [null, 4, 6, 6, 5, 4], 'A*': [null, 0, 2, 2, 2, 0], E7: [0, 2, 0, 1, 0, 0]
    };
    const EXERCISES = [
        { id: 'video', icon: 'в–¶', title: 'РџРѕСЃРјРѕС‚СЂРё РІРёРґРµРѕ', subtitle: 'РљРѕСЂРѕС‚РєРѕ СЂР°Р·Р±РµСЂС‘Рј РїРµСЃРЅСЋ', action: 'video' },
        { id: 'chords', icon: 'в—‰', title: 'РђРєРєРѕСЂРґС‹ РїРѕ СЃС‚СЂСѓРЅР°Рј', subtitle: 'РџРѕСЃС‚Р°РІСЊ РїР°Р»СЊС†С‹ Рё СЃС‹РіСЂР°Р№ РЅРѕС‚С‹', action: 'chords' },
        { id: 'transitions', icon: 'в‡„', title: 'РџРµСЂРµС…РѕРґС‹ РјРµР¶РґСѓ Р°РєРєРѕСЂРґР°РјРё', subtitle: 'РџРѕР№РјР°Р№ Р°РєРєРѕСЂРґ Рё РґРµСЂР¶Рё СЃРµСЂРёСЋ', action: 'transitions' },
        { id: 'rhythm', icon: 'в™©', title: 'Р РёС‚Рј Р±РѕСЏ', subtitle: 'РРіСЂР°Р№ РїРѕРґ РїСѓР»СЊСЃ РјРµС‚СЂРѕРЅРѕРјР°', action: 'rhythm' },
        { id: 'song', icon: 'в™«', title: 'РРіСЂР°С‚СЊ РїРµСЃРЅСЋ С†РµР»РёРєРѕРј', subtitle: 'РџСЂРѕР№РґРё РїРµСЃРЅСЋ РІ СЃРІРѕС‘Рј С‚РµРјРїРµ', action: 'song' }
    ];
    let song = null;
    let sequence = [];
    let chordIndex = 0;
    let passedStrings = new Set();
    let streak = 0;
    let mode = 'free';
    let autoAdvance = true;
    let beatTimer = 0;
    let transitionComplete = false;

    function savedProgress() {
        try { return JSON.parse(localStorage.getItem('guitarru:course-progress') || '{}'); } catch { return {}; }
    }
    function storeProgress(progress) {
        try { localStorage.setItem('guitarru:course-progress', JSON.stringify(progress)); } catch { /* session-only progress */ }
    }
    function songProgress() { return savedProgress()[song?.id] || {}; }
    function chordsForSong() {
        const sectionIndex = Number($('#lessonSectionSelect')?.value || 0);
        return song?.guide?.sections?.[sectionIndex]?.chords || song?.guide?.lessonChords || song?.guide?.chords || ['Em', 'C', 'G', 'D'];
    }
    function fillCourse() {
        if (!song) return;
        $('#courseTitle').textContent = song.title;
        $('#courseArtist').textContent = song.artist;
        const progress = songProgress();
        const done = EXERCISES.filter(item => progress[item.id]).length;
        const percent = Math.round(done / EXERCISES.length * 100);
        $('#courseProgressValue').textContent = `${percent}%`;
        $('#courseProgressBar').style.width = `${percent}%`;
        $('#exerciseList').replaceChildren(...EXERCISES.map((item, index) => {
            const card = document.createElement('button');
            card.type = 'button'; card.className = 'exercise-card';
            card.dataset.status = progress[item.id] ? 'done' : 'new';
            const status = progress[item.id] ? 'РџСЂРѕР№РґРµРЅРѕ' : 'РќРµ РЅР°С‡Р°С‚Рѕ';
            card.innerHTML = `<span class="exercise-index">0${index + 1}</span><span class="exercise-icon">${item.icon}</span><span class="exercise-copy"><strong>${item.title}</strong><small>${item.subtitle}</small><em>${status}</em></span><span class="exercise-arrow">${progress[item.id] ? 'вњ“' : 'вЂє'}</span>`;
            card.addEventListener('click', () => launchExercise(item.action));
            return card;
        }));
    }
    function markExercise(id) {
        const all = savedProgress();
        all[song.id] = { ...all[song.id], [id]: true };
        storeProgress(all); fillCourse();
    }
    function launchExercise(action) {
        sequence = [...chordsForSong()];
        chordIndex = 0; streak = 0; transitionComplete = false;
        const isChordDrill = action === 'chords';
        if (action === 'video') {
            $('#transitionTitle').textContent = 'Р’РёРґРµРѕСЂР°Р·Р±РѕСЂ';
            $('#transitionEyebrow').textContent = 'РЎРљРћР Рћ';
            $('#transitionStatus').textContent = 'Р’РёРґРµРѕСЂР°Р·Р±РѕСЂ РїРѕСЏРІРёС‚СЃСЏ Р·РґРµСЃСЊ. Рђ РїРѕРєР° РјРѕР¶РЅРѕ РїРѕС‚СЂРµРЅРёСЂРѕРІР°С‚СЊ Р°РєРєРѕСЂРґС‹.';
            $('#transitionNextButton').hidden = false;
            $('#transitionNextButton').textContent = 'Рљ Р°РєРєРѕСЂРґР°Рј';
            $('#transitionNextButton').onclick = () => launchExercise('transitions');
            $('#transitionMicButton').hidden = true;
            $('#transitionScreen').hidden = false; courseScreen.hidden = true;
            return;
        }
        if (action === 'rhythm') mode = 'tempo';
        if (action === 'song') sequence = song?.guide?.sections?.flatMap(section => section.chords) || sequence;
        $('#transitionTitle').textContent = isChordDrill ? 'РђРєРєРѕСЂРґС‹ РїРѕ СЃС‚СЂСѓРЅР°Рј' : action === 'song' ? 'РРіСЂР°РµРј РїРµСЃРЅСЋ' : action === 'rhythm' ? 'Р РёС‚Рј Р±РѕСЏ' : 'РџРµСЂРµС…РѕРґС‹';
        $('#transitionEyebrow').textContent = isChordDrill ? 'РћР”РРќ РђРљРљРћР Р” Р—Рђ Р РђР—' : 'РўР Р•РќРђР–РЃР  РџР•Р Р•РҐРћР”РћР’';
        $('#transitionNextButton').hidden = true;
        $('#transitionMicButton').hidden = false;
        $('#transitionScreen').dataset.exercise = action;
        document.querySelectorAll('[data-transition-mode]').forEach(button => button.classList.toggle('active', button.dataset.transitionMode === mode));
        renderTransition();
        courseScreen.hidden = true; $('#transitionScreen').hidden = false;
        window.GuitarRU?.startMicrophone();
        if (mode === 'tempo') startBeat(); else stopBeat();
    }
    function renderRail() {
        const rail = $('#chordRail'); rail.replaceChildren();
        const from = Math.max(0, chordIndex - 2), to = Math.min(sequence.length, chordIndex + 4);
        for (let i = from; i < to; i += 1) {
            const item = document.createElement('div'); item.className = `rail-chord${i === chordIndex ? ' current' : i < chordIndex ? ' passed' : ''}`;
            item.innerHTML = `<strong>${sequence[i]}</strong><span>${i < chordIndex ? 'вњ“' : i === chordIndex ? 'РЎР•Р™Р§РђРЎ' : 'В·'}</span>`;
            rail.append(item);
        }
    }
    function drawDiagram(chord) {
        const frets = FINGERINGS[chord] || FINGERINGS[chord.replace(/m$/, 'm')] || FINGERINGS.Em;
        const positive = frets.filter(x => Number.isInteger(x) && x > 0);
        const offset = positive.length && Math.min(...positive) > 3 ? Math.min(...positive) - 1 : 0;
        const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svg.setAttribute('viewBox', '0 0 180 140'); svg.setAttribute('role', 'img'); svg.setAttribute('aria-label', `${chord}, Р°РїРїР»РёРєР°С‚СѓСЂР°`);
        for (let i = 0; i < 6; i += 1) {
            const x = 20 + i * 28;
            const line = document.createElementNS(svg.namespaceURI, 'line'); line.setAttribute('x1', x); line.setAttribute('x2', x); line.setAttribute('y1', 18); line.setAttribute('y2', 128); line.setAttribute('class', `diagram-string${passedStrings.has(i) ? ' played' : ''}`); svg.append(line);
            const fret = frets[i];
            if (fret === null) { const muted = document.createElementNS(svg.namespaceURI, 'text'); muted.setAttribute('x', x); muted.setAttribute('y', 12); muted.setAttribute('text-anchor', 'middle'); muted.textContent = 'Г—'; muted.setAttribute('class', 'diagram-muted'); svg.append(muted); }
            if (fret === 0) { const open = document.createElementNS(svg.namespaceURI, 'circle'); open.setAttribute('cx', x); open.setAttribute('cy', 10); open.setAttribute('r', 3); open.setAttribute('class', 'diagram-open'); svg.append(open); }
            if (Number.isInteger(fret) && fret > 0) { const cy = 27 + (fret - 1 - offset) * 23; const dot = document.createElementNS(svg.namespaceURI, 'circle'); dot.setAttribute('cx', x); dot.setAttribute('cy', cy); dot.setAttribute('r', 8); dot.setAttribute('class', `diagram-finger${passedStrings.has(i) ? ' played' : ''}`); const n = document.createElementNS(svg.namespaceURI, 'text'); n.setAttribute('x', x); n.setAttribute('y', cy + 3); n.setAttribute('text-anchor', 'middle'); n.setAttribute('class', 'diagram-finger-number'); n.textContent = String(Math.min(i + 1, 4)); svg.append(dot, n); }
        }
        for (let f = 0; f < 5; f += 1) { const line = document.createElementNS(svg.namespaceURI, 'line'); line.setAttribute('x1', 20); line.setAttribute('x2', 160); line.setAttribute('y1', 18 + f * 23); line.setAttribute('y2', 18 + f * 23); line.setAttribute('class', f === 0 ? 'diagram-nut' : 'diagram-fret'); svg.append(line); }
        $('#transitionDiagram').replaceChildren(svg);
    }
    function renderTransition() {
        const chord = sequence[chordIndex];
        if (!chord) { finishExercise(); return; }
        const frets = FINGERINGS[chord] || FINGERINGS.Em;
        $('#transitionChordName').textContent = chord;
        $('#transitionNextChord').textContent = `РЎР»РµРґСѓСЋС‰РёР№: ${sequence[chordIndex + 1] || 'С„РёРЅРёС€'}`;
        $('#transitionProgressLabel').textContent = `РђРљРљРћР Р” ${chordIndex + 1} / ${sequence.length}`;
        $('#transitionProgressPercent').textContent = `${Math.round(chordIndex / sequence.length * 100)}%`;
        $('#transitionProgressBar').style.width = `${chordIndex / sequence.length * 100}%`;
        $('#transitionStreak strong').textContent = streak;
        $('#transitionStringMarks').replaceChildren(...frets.map((fret, index) => {
            const chip = document.createElement('span'); chip.className = `string-mark${fret === null ? ' muted' : passedStrings.has(index) ? ' passed' : ''}`;
            chip.textContent = fret === null ? 'Г—' : passedStrings.has(index) ? 'вњ“' : String(6 - index); chip.title = fret === null ? 'РќРµ РёРіСЂР°С‚СЊ' : `РЎС‚СЂСѓРЅР° ${6 - index}`; return chip;
        }));
        renderRail(); drawDiagram(chord);
        $('#transitionStatus').textContent = `РЎС‹РіСЂР°Р№ СЃС‚СЂСѓРЅС‹ Р°РєРєРѕСЂРґР° ${chord} РїРѕ РѕРґРЅРѕР№`;
    }
    function startBeat() {
        stopBeat(); $('#beatPulse').classList.add('running');
        const bpm = Number($('#transitionTempo').value); $('#transitionTempoValue').textContent = `${bpm} BPM`;
        beatTimer = window.setInterval(() => { const pulse = $('#beatPulse'); pulse.classList.remove('tick'); void pulse.offsetWidth; pulse.classList.add('tick'); }, 60000 / bpm);
    }
    function stopBeat() { if (beatTimer) clearInterval(beatTimer); beatTimer = 0; $('#beatPulse').classList.remove('running'); }
    function checkChordPitch(midi, cents) {
        if ($('#transitionScreen').hidden || transitionComplete || Math.abs(cents) > 32) return;
        const chord = sequence[chordIndex]; if (!chord) return;
        const frets = FINGERINGS[chord] || FINGERINGS.Em;
        const pitchClass = ((Math.round(midi) % 12) + 12) % 12;
        const target = frets.findIndex((fret, index) => fret !== null && !passedStrings.has(index) && ((BASE_MIDI[index] + fret) % 12) === pitchClass);
        if (target < 0) {
            if (autoAdvance) $('#transitionStatus').textContent = 'РџРѕРєР° РЅРµ СЃРѕРІРїР°Р»Рѕ вЂ” СЃС‹РіСЂР°Р№ СЃР»РµРґСѓСЋС‰СѓСЋ РЅРѕС‚Сѓ Р°РєРєРѕСЂРґР°';
            return;
        }
        passedStrings.add(target); streak += 1;
        tgHaptic('impact');
        const exercise = $('#transitionScreen').dataset.exercise;
        const required = frets.map((fret, index) => fret === null ? -1 : index).filter(index => index >= 0);
        $('#transitionStatus').textContent = `вњ“ РЎС‚СЂСѓРЅР° ${6 - target} Р·РІСѓС‡РёС‚ РІРµСЂРЅРѕ`;
        $('#transitionStreak strong').textContent = streak;
        $('#transitionScreen').classList.add('correct-flash'); setTimeout(() => $('#transitionScreen').classList.remove('correct-flash'), 240);
        drawDiagram(chord);
        $('#transitionStringMarks').children[target]?.classList.add('passed');
        if (passedStrings.size === required.length) {
            $('#transitionStatus').textContent = `вњ“ РђРєРєРѕСЂРґ ${chord}!`;
            $('#transitionChordName').classList.add('chord-complete');
            const exerciseId = exercise === 'chords' ? 'chords' : exercise === 'song' ? 'song' : exercise === 'rhythm' ? 'rhythm' : 'transitions';
            if (chordIndex === sequence.length - 1) markExercise(exerciseId);
            if (autoAdvance) setTimeout(nextChord, 520);
            else { $('#transitionNextButton').hidden = false; $('#transitionNextButton').onclick = nextChord; }
        }
    }
    function nextChord() {
        $('#transitionChordName').classList.remove('chord-complete');
        passedStrings = new Set(); chordIndex += 1; $('#transitionNextButton').hidden = true;
        if (chordIndex >= sequence.length) finishExercise(); else renderTransition();
    }
    function finishExercise() {
        transitionComplete = true; stopBeat();
        $('#transitionProgressPercent').textContent = '100%'; $('#transitionProgressBar').style.width = '100%';
        $('#transitionStatus').textContent = 'РЈРїСЂР°Р¶РЅРµРЅРёРµ РїСЂРѕР№РґРµРЅРѕ! РћС‚Р»РёС‡РЅР°СЏ СЃРµСЂРёСЏ рџ”Ґ';
        $('#transitionChordName').textContent = 'вњ“'; $('#transitionChordName').classList.add('chord-complete');
        $('#transitionNextButton').hidden = false; $('#transitionNextButton').textContent = 'Рљ РїР»Р°РЅСѓ РѕР±СѓС‡РµРЅРёСЏ';
        $('#transitionNextButton').onclick = () => { $('#transitionScreen').hidden = true; courseScreen.hidden = false; fillCourse(); };
        tgHaptic('success');
    }
    function tgHaptic(kind) {
        const h = window.Telegram?.WebApp?.HapticFeedback;
        if (!h) return;
        if (kind === 'success') h.notificationOccurred?.('success'); else h.impactOccurred?.('light');
    }
    function backToCourse() { stopBeat(); $('#transitionScreen').hidden = true; courseScreen.hidden = false; fillCourse(); }

    document.querySelector('[data-course-back]').addEventListener('click', () => { courseScreen.hidden = true; $('#songsScreen').hidden = false; });
    document.querySelector('[data-transition-back]').addEventListener('click', backToCourse);
    $('#transitionTunerButton').addEventListener('click', () => { $('#transitionScreen').hidden = true; $('#tunerScreen').hidden = false; });
    $('#transitionMicButton').addEventListener('click', () => window.GuitarRU?.startMicrophone());
    $('#transitionAuto').addEventListener('change', event => { autoAdvance = event.target.checked; });
    $('#transitionTempo').addEventListener('input', () => { if (mode === 'tempo') startBeat(); });
    document.querySelectorAll('[data-transition-mode]').forEach(button => button.addEventListener('click', () => {
        mode = button.dataset.transitionMode;
        document.querySelectorAll('[data-transition-mode]').forEach(item => item.classList.toggle('active', item === button));
        $('#transitionTempoControl').hidden = mode !== 'tempo';
        if (mode === 'tempo') startBeat(); else stopBeat();
    }));

    window.GuitarTraining = {
        selectSong(value) { song = value; fillCourse(); },
        screenChanged(screenId) { if (screenId !== 'transitionScreen') stopBeat(); },
        onPitch: checkChordPitch
    };
})();

