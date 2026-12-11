(() => {
    const $ = (selector) => document.querySelector(selector);
    const courseScreen = $('#courseScreen');
    if (!courseScreen) return;

    const BASE_MIDI = [40, 45, 50, 55, 59, 64];
    const SECTION_EXERCISES = [
        { id: 'chords', icon: '◉', title: 'Аккорды по струнам', subtitle: 'Поставь пальцы и сыграй ноты', action: 'chords' },
        { id: 'transitions', icon: '⇄', title: 'Переходы между аккордами', subtitle: 'Поймай аккорд и держи серию', action: 'transitions' },
        { id: 'rhythm', icon: '♩', title: 'Ритм боя', subtitle: 'Играй под пульс метронома', action: 'rhythm' },
        { id: 'sections', icon: '▤', title: 'Репетиция частей', subtitle: 'Вступление, куплет и припев в своём темпе', action: 'sections' }
    ];
    let song = null;
    let currentSectionIndex = 0;
    let sequence = [];
    let chordIndex = 0;
    let passedStrings = new Set();
    let streak = 0;
    let mode = 'free';
    let autoAdvance = true;
    let beatTimer = 0;
    let beatAnimation = 0;
    let beatContext = null;
    let nextBeatTime = 0;
    let beatOrigin = 0;
    let beatNumber = 0;
    let tempoBar = 0;
    let tempoChordPassed = false;
    let tempoMissedCount = 0;
    let lastVisualBeat = -1;
    let transitionComplete = false;
    let chordMatchFrames = 0;
    let chordDrillStarted = false;
    let stringPitchLatched = false;
    let quietAudioSince = 0;
    let chordMismatchSince = 0;
    let lastSoundHintAt = 0;
    let wrongPitchLatched = false;
    let rhythmTapHits = 0;
    let rhythmTapMisses = 0;
    let rhythmTapTotal = 0;
    let lastRhythmTapBeat = -1;
    const audioDebugEnabled = new URLSearchParams(location.search).get('debug') === '1';
    $('#audioDebug').hidden = !audioDebugEnabled;

    function savedProgress() {
        try { return JSON.parse(localStorage.getItem('guitarru:course-progress') || '{}'); } catch { return {}; }
    }
    function storeProgress(progress) {
        try { localStorage.setItem('guitarru:course-progress', JSON.stringify(progress)); } catch { /* session-only progress */ }
    }
    function songProgress() { return savedProgress()[song?.id] || {}; }
    function updateStreakUI() {
        const key = `guitarru:best-streak:${song?.id || 'unknown'}:${$('#transitionScreen').dataset.exercise || 'practice'}`;
        let record = 0;
        try { record = Math.max(0, Number(localStorage.getItem(key)) || 0); } catch { /* session-only record */ }
        if (streak > record) {
            record = streak;
            try { localStorage.setItem(key, String(record)); } catch { /* keep the in-session record */ }
        }
        $('#transitionStreak strong').textContent = streak;
        $('#transitionBestStreak').textContent = `Рекорд ${record}`;
        $('#transitionStreak').classList.toggle('streak-hot', streak >= 2);
        $('#transitionStreak').classList.toggle('streak-super', streak >= 5);
    }
    function courseSections() {
        const sections = song?.guide?.sections;
        if (sections?.length) return sections;
        return song?.guide ? [{ name: song.guide.section || 'Аккордовое упражнение', chords: song.guide.lessonChords || song.guide.chords || [] }] : [];
    }
    function progressKey(sectionIndex, exerciseId) { return `section-${sectionIndex}-${exerciseId}`; }
    function exerciseDone(progress, sectionIndex, exerciseId) {
        return Boolean(progress[progressKey(sectionIndex, exerciseId)] || (courseSections().length === 1 && progress[exerciseId]));
    }
    function exerciseStarted(progress, sectionIndex, exerciseId) {
        return Boolean(progress[`${progressKey(sectionIndex, exerciseId)}-started`]);
    }
    function makeExerciseCard(item, number, status, onClick) {
        const card = document.createElement('button');
        card.type = 'button'; card.className = 'exercise-card'; card.dataset.status = status;
        const index = document.createElement('span'); index.className = 'exercise-index'; index.textContent = String(number).padStart(2, '0');
        const icon = document.createElement('span'); icon.className = 'exercise-icon'; icon.textContent = item.icon;
        const copy = document.createElement('span'); copy.className = 'exercise-copy';
        const title = document.createElement('strong'); title.textContent = item.title;
        const subtitle = document.createElement('small'); subtitle.textContent = item.subtitle;
        const state = document.createElement('em'); state.textContent = status === 'done' ? 'Пройдено' : status === 'started' ? 'В процессе' : 'Не начато';
        copy.append(title, subtitle, state);
        const arrow = document.createElement('span'); arrow.className = 'exercise-arrow'; arrow.textContent = status === 'done' ? '✓' : '›';
        card.append(index, icon, copy, arrow); card.addEventListener('click', onClick);
        return card;
    }
    function makeVideoCard(number, section) {
        const card = document.createElement('button');
        card.type = 'button'; card.className = 'exercise-card video-exercise-card';
        const index = document.createElement('span'); index.className = 'exercise-index'; index.textContent = String(number).padStart(2, '0');
        const icon = document.createElement('span'); icon.className = 'exercise-icon'; icon.textContent = '▶';
        const copy = document.createElement('span'); copy.className = 'exercise-copy';
        const title = document.createElement('strong'); title.textContent = 'Видеоразбор';
        const subtitle = document.createElement('small'); subtitle.textContent = 'Посмотри разбор этой части песни';
        const state = document.createElement('em'); state.textContent = 'Скоро появится';
        copy.append(title, subtitle, state);
        const arrow = document.createElement('span'); arrow.className = 'exercise-arrow'; arrow.textContent = '›';
        card.append(index, icon, copy, arrow);
        card.addEventListener('click', () => {
            const dialog = $('#courseVideoDialog');
            $('#courseVideoTitle').textContent = `${song.title} · ${section.name || 'видеоурок'}`;
            $('#courseVideoDescription').textContent = 'Видеоурок для этой части готовится. Пока можно пройти упражнения и разобрать аппликатуры аккордов.';
            if (typeof dialog.showModal === 'function') dialog.showModal(); else dialog.setAttribute('open', '');
        });
        return card;
    }
    function chordsForSong() {
        return song?.guide?.sections?.[currentSectionIndex]?.chords || song?.guide?.lessonChords || song?.guide?.chords || ['Em', 'C', 'G', 'D'];
    }
    function chordInstruction(chord) {
        const shape = window.GuitarChords?.requireShape(chord);
        if (!shape) return 'Аппликатура пока не добавлена';
        const strings = ['6-я', '5-я', '4-я', '3-я', '2-я', '1-я'];
        return shape.frets.map((fret, index) => {
            if (fret === null) return `${strings[index]} не играть`;
            if (fret === 0) return `${strings[index]} открытая`;
            const finger = shape.fingers?.[index] ? `, палец ${shape.fingers[index]}` : '';
            return `${strings[index]} лад ${fret}${finger}`;
        }).join(' · ');
    }
    function fillCourse() {
        if (!song) return;
        $('#courseTitle').textContent = song.title;
        $('#courseArtist').textContent = song.artist;
        const progress = songProgress();
        const sections = courseSections();
        $('#courseSongLevel').textContent = `${song.difficultyLabel || ''}${song.guide?.description ? ' · Учебная версия' : ''}`.trim();
        $('#courseDescription').textContent = song.guide?.description || 'Выбери упражнение и тренируйся на аккордах этой песни.';
        const chords = [...new Set(sections.flatMap(section => section.chords || []))];
        $('#courseChordList').replaceChildren(...chords.map(chord => { const chip = document.createElement('span'); chip.textContent = chord; return chip; }));
        const sectionCount = Math.max(1, sections.length);
        const total = sectionCount * SECTION_EXERCISES.length + 1;
        const done = sections.reduce((sum, section, index) => sum + SECTION_EXERCISES.filter(item => exerciseDone(progress, index, item.id)).length, 0) + Number(Boolean(progress.song));
        const percent = total ? Math.round(done / total * 100) : 0;
        $('#courseProgressCount').textContent = `${done} / ${total}`;
        $('#courseProgressValue').textContent = `${percent}%`;
        $('#courseProgressBar').style.width = `${percent}%`;
        let exerciseNumber = 1;
        $('#courseChapters').replaceChildren(...sections.map((section, sectionIndex) => {
            const chapter = document.createElement('section'); chapter.className = 'course-chapter';
            const heading = document.createElement('div'); heading.className = 'course-chapter-heading';
            const title = document.createElement('h3'); title.textContent = section.name || `Глава ${sectionIndex + 1}`;
            const chapterDone = SECTION_EXERCISES.filter(item => exerciseDone(progress, sectionIndex, item.id)).length;
            const count = document.createElement('span'); count.textContent = `${chapterDone} / ${SECTION_EXERCISES.length}`;
            heading.append(title, count);
            const chordList = document.createElement('div'); chordList.className = 'course-chord-list chapter-chords';
            chordList.replaceChildren(...(section.chords || []).map(chord => { const chip = document.createElement('span'); chip.textContent = chord; return chip; }));
            const setupList = document.createElement('div'); setupList.className = 'chord-setup-list';
            const setupChords = [...new Set(section.chords || [])];
            setupList.replaceChildren(...setupChords.map(chord => {
                const card = document.createElement('article'); card.className = 'chord-setup-card';
                const diagram = document.createElement('div'); diagram.className = 'chord-setup-diagram';
                const svg = window.GuitarChords?.renderChordDiagram(chord, { size: 'small' });
                if (svg) diagram.append(svg);
                const copy = document.createElement('div'); copy.className = 'chord-setup-copy';
                const name = document.createElement('strong'); name.textContent = chord;
                const hint = document.createElement('span'); hint.textContent = 'Как ставить';
                const detail = document.createElement('small'); detail.className = 'chord-setup-detail'; detail.textContent = chordInstruction(chord);
                const action = document.createElement('button'); action.type = 'button'; action.textContent = 'Тренировать';
                action.addEventListener('click', () => launchCourseExercise('chords', sectionIndex, chord));
                copy.append(name, hint, detail, action); card.append(diagram, copy); return card;
            }));
            const exercises = document.createElement('div'); exercises.className = 'exercise-list';
            exercises.append(makeVideoCard(exerciseNumber++, section));
            for (const item of SECTION_EXERCISES) {
                const status = exerciseDone(progress, sectionIndex, item.id) ? 'done' : exerciseStarted(progress, sectionIndex, item.id) ? 'started' : 'new';
                exercises.append(makeExerciseCard(item, exerciseNumber++, status, () => launchCourseExercise(item.action, sectionIndex)));
            }
            chapter.append(heading, chordList, setupList, exercises); return chapter;
        }));
        const finalItem = { id: 'song', icon: '♫', title: 'Играть песню целиком', subtitle: `${song.tempo || 80} BPM · все части подряд` };
        const finalStatus = progress.song ? 'done' : progress['song-started'] ? 'started' : 'new';
        $('#courseFinalExercise').replaceChildren(makeExerciseCard(finalItem, exerciseNumber, finalStatus, () => launchCourseExercise('fullSong', null)));
    }
    function launchCourseExercise(action, sectionIndex, singleChord = null) {
        currentSectionIndex = sectionIndex === null ? 0 : sectionIndex;
        const all = savedProgress();
        const current = all[song.id] || {};
        current[sectionIndex === null ? `${action}-started` : `${progressKey(sectionIndex, action)}-started`] = true;
        all[song.id] = current; storeProgress(all);
        if ((action === 'sections' || action === 'fullSong') && window.GuitarSongView) {
            fillCourse();
            if (action === 'fullSong') window.GuitarSongView.openFull(song);
            else window.GuitarSongView.open(song, sectionIndex);
            return;
        }
        if (action === 'song' && window.GuitarSongView) {
            fillCourse(); window.GuitarSongView.open(song); return;
        }
        launchExercise(action, singleChord);
    }
    function setSongPracticeStatus(done) {
        const all = savedProgress();
        const progress = { ...all[song.id], 'song-started': true };
        if (done) progress.song = true;
        all[song.id] = progress;
        storeProgress(all); fillCourse();
    }
    function markSongSectionDone(sectionIndex) {
        const all = savedProgress();
        const progress = { ...all[song.id], [`song-section-${sectionIndex}`]: true, [progressKey(sectionIndex, 'sections')]: true, [`${progressKey(sectionIndex, 'sections')}-started`]: true, 'song-started': true };
        all[song.id] = progress; storeProgress(all); fillCourse();
    }
    function markExercise(id) {
        const all = savedProgress();
        const key = id === 'song' ? 'song' : progressKey(currentSectionIndex, id);
        all[song.id] = { ...all[song.id], [key]: true, [`${key}-started`]: true };
        storeProgress(all); fillCourse();
    }
    function launchExercise(action, singleChord = null) {
        sequence = [...chordsForSong()];
        if (singleChord) sequence = [singleChord];
        chordIndex = 0; streak = 0; transitionComplete = false; chordMatchFrames = 0; chordDrillStarted = false; stringPitchLatched = false;
        quietAudioSince = 0; chordMismatchSince = 0; lastSoundHintAt = 0; wrongPitchLatched = false; rhythmTapHits = 0; rhythmTapMisses = 0; rhythmTapTotal = 0; lastRhythmTapBeat = -1;
        mode = action === 'rhythm' ? 'tempo' : 'free';
        $('#chordRail').replaceChildren();
        delete $('#chordRail').dataset.sequence;
        tempoBar = 0; tempoChordPassed = false; tempoMissedCount = 0;
        const isChordDrill = action === 'chords';
        if (action === 'rhythm') mode = 'tempo';
        if (action === 'song') sequence = song?.guide?.sections?.flatMap(section => section.chords) || sequence;
        $('#transitionTitle').textContent = isChordDrill ? 'Аккорды по струнам' : action === 'song' ? 'Играем песню' : action === 'rhythm' ? 'Ритм боя' : 'Переходы';
        $('#transitionEyebrow').textContent = isChordDrill ? 'ОДИН АККОРД ЗА РАЗ' : 'ТРЕНАЖЁР ПЕРЕХОДОВ';
        $('#transitionNextButton').hidden = true;
        $('#transitionMicButton').hidden = false;
        $('#transitionScreen').dataset.exercise = action;
        courseScreen.hidden = true; $('#transitionScreen').hidden = false;
        document.querySelectorAll('[data-transition-mode]').forEach(button => button.classList.toggle('active', button.dataset.transitionMode === mode));
        $('#transitionTempoControl').hidden = mode !== 'tempo';
        $('#transitionStrumTap').hidden = action !== 'rhythm';
        renderTransition();
        $('#transitionLoader').classList.add('visible');
        window.setTimeout(() => $('#transitionLoader').classList.remove('visible'), 520);
        window.GuitarRU?.startMicrophone();
        if (mode === 'tempo') startBeat(); else stopBeat();
    }
    function renderRail() {
        const rail = $('#chordRail');
        const railSequence = JSON.stringify(sequence);
        if (rail.dataset.sequence !== railSequence) {
            rail.dataset.sequence = railSequence;
            rail.replaceChildren(...sequence.map((chord, index) => {
                const item = document.createElement('div'); item.className = 'rail-chord'; item.dataset.index = String(index);
                const diagram = document.createElement('div'); diagram.className = 'rail-diagram';
                const svg = window.GuitarChords?.renderChordDiagram(chord, { size: 'small' });
                if (svg) diagram.append(svg); else item.classList.add('unavailable');
                const name = document.createElement('strong'); name.textContent = chord;
                const check = document.createElement('span'); check.className = 'rail-check'; check.textContent = '✓';
                item.append(diagram, name, check); return item;
            }));
        }
        const current = rail.children[chordIndex];
        [...rail.children].forEach((item, index) => {
            item.classList.toggle('current', index === chordIndex);
            item.classList.toggle('passed', index < chordIndex);
        });
        if (current) {
            const viewport = rail.parentElement;
            const itemRect = current.getBoundingClientRect();
            const viewportRect = viewport.getBoundingClientRect();
            const shift = itemRect.left + itemRect.width / 2 - (viewportRect.left + viewportRect.width / 2);
            rail.style.transform = 'translate3d(' + -shift + 'px,0,0)';
        }
    }
    function renderStrumPattern() {
        const pattern = $('#transitionStrumPattern');
        if (!pattern) return;
        const strokes = song?.strumPattern || [];
        pattern.replaceChildren(...strokes.map((stroke, index) => {
            const mark = document.createElement('span');
            mark.className = `transition-strum-mark${stroke.up ? ' up' : ''}`;
            mark.dataset.beat = String(stroke.beat);
            mark.textContent = stroke.up ? '↑' : '↓';
            mark.setAttribute('aria-label', `${stroke.up ? 'Вверх' : 'Вниз'}, удар ${index + 1}`);
            return mark;
        }));
        pattern.hidden = $('#transitionScreen').dataset.exercise !== 'rhythm';
    }
    function drawDiagram(chord) {
        const svg = window.GuitarChords?.renderChordDiagram(chord, { size: 'large', passedStrings });
        if (!svg) { $('#transitionDiagram').replaceChildren(); $('#transitionStatus').textContent = `Аппликатура аккорда ${chord} пока не добавлена`; return; }
        $('#transitionDiagram').replaceChildren(svg);
    }
    function renderTransition() {
        const chord = sequence[chordIndex];
        if (!chord) { finishExercise(); return; }
        const shape = window.GuitarChords?.requireShape(chord);
        if (!shape) { $('#transitionStatus').textContent = `Нет проверенной аппликатуры для ${chord}`; return; }
        $('#transitionChordName').textContent = chord;
        $('#transitionNextChord').textContent = `Следующий: ${sequence[chordIndex + 1] || 'финиш'}`;
        $('#transitionProgressLabel').textContent = `АККОРД ${chordIndex + 1} / ${sequence.length}`;
        $('#transitionProgressPercent').textContent = `${Math.round(chordIndex / sequence.length * 100)}%`;
        $('#transitionProgressBar').style.width = `${chordIndex / sequence.length * 100}%`;
        $('#transitionScreen').classList.toggle('string-mode', $('#transitionScreen').dataset.exercise === 'chords');
        $('#transitionScreen').classList.toggle('tempo-mode', mode === 'tempo');
        $('#transitionScreen').classList.toggle('chord-warmup', $('#transitionScreen').dataset.exercise === 'chords' && !chordDrillStarted);
        updateStreakUI();
        const playable = shape.frets.map((fret, index) => fret === null ? -1 : index).filter(index => index >= 0);
        $('#transitionStringMarks').replaceChildren(...shape.frets.map((fret, index) => {
            const mark = document.createElement('span');
            mark.className = `string-mark${fret === null ? ' muted' : passedStrings.has(index) ? ' passed' : ''}`;
            mark.textContent = fret === null ? '×' : passedStrings.has(index) ? '✓' : String(6 - index);
            return mark;
        }));
        [...$('#chordDots').children].forEach((dot, index) => dot.classList.toggle('filled', playable.length > 0 && index < Math.ceil(passedStrings.size / playable.length * 3)));
        renderRail(); drawDiagram(chord);
        renderStrumPattern();
        const isChordDrill = $('#transitionScreen').dataset.exercise === 'chords';
        $('#transitionHint').textContent = isChordDrill
            ? chordDrillStarted ? 'Теперь сыграйте струны по одной' : 'Для начала сыграйте аккорд'
            : 'Для начала сыграйте аккорд';
        $('#transitionStatus').textContent = isChordDrill
            ? chordDrillStarted ? `Сыграйте по очереди струны аккорда ${chord}` : `Возьмите ${chord} по схеме и сыграйте все струны`
            : `Сыграйте аккорд ${chord}`;
    }
    function startBeat({ preserveChord = false } = {}) {
        stopBeat();
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (!AudioContextClass) { $('#transitionStatus').textContent = 'Метроном недоступен в этом браузере'; return; }
        try {
            beatContext ||= new AudioContextClass();
            beatContext.resume().catch(() => {});
        } catch { $('#transitionStatus').textContent = 'Не удалось запустить метроном'; return; }

        const bpm = Number($('#transitionTempo').value);
        $('#transitionTempoValue').textContent = `${bpm} BPM`;
        $('#transitionScreen').classList.add('tempo-mode');
        $('#beatPulse').classList.add('running');
        tempoBar = 0;
        if (!preserveChord) tempoChordPassed = false;
        beatNumber = 0; lastVisualBeat = -1;
        // AudioContext clock plus a short lookahead keeps clicks stable when the UI thread stutters.
        nextBeatTime = beatContext.currentTime + 0.12;
        beatOrigin = nextBeatTime;
        beatTimer = window.setInterval(scheduleBeats, 25);
        beatAnimation = window.requestAnimationFrame(updateBeatVisual);
    }
    function scheduleBeats() {
        if (!beatContext || beatContext.state !== 'running') return;
        const secondsPerBeat = 60 / Number($('#transitionTempo').value);
        const scheduleThrough = beatContext.currentTime + 0.12;
        while (nextBeatTime < scheduleThrough) {
            scheduleClick(nextBeatTime, beatNumber % 4 === 0);
            nextBeatTime += secondsPerBeat;
            beatNumber += 1;
        }
    }
    function scheduleClick(time, accented) {
        const oscillator = beatContext.createOscillator();
        const gain = beatContext.createGain();
        oscillator.type = 'sine'; oscillator.frequency.value = accented ? 1046 : 784;
        gain.gain.setValueAtTime(0.0001, time);
        gain.gain.exponentialRampToValueAtTime(accented ? 0.075 : 0.045, time + 0.004);
        gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.045);
        oscillator.connect(gain).connect(beatContext.destination);
        oscillator.start(time); oscillator.stop(time + 0.05);
    }
    function updateBeatVisual() {
        if (!beatContext || $('#transitionScreen').hidden || mode !== 'tempo') return;
        const beatDuration = 60 / Number($('#transitionTempo').value);
        // Use the scheduled timeline origin, not setInterval timing, for bar boundaries and UI progress.
        const progressBeats = Math.max(0, (beatContext.currentTime - beatOrigin) / beatDuration);
        const absoluteBeat = Math.floor(progressBeats);
        const activeBar = Math.floor(absoluteBeat / 4);
        if (activeBar > tempoBar) onTempoBar(activeBar);
        if (transitionComplete) return;
        if (absoluteBeat !== lastVisualBeat) {
            lastVisualBeat = absoluteBeat;
            const pulse = $('#beatPulse'); pulse.classList.remove('tick'); void pulse.offsetWidth; pulse.classList.add('tick');
        }
        const withinBar = (progressBeats % 4) / 4;
        const pattern = $('#transitionStrumPattern');
        if (pattern) {
            const beat = progressBeats % 4;
            pattern.querySelectorAll('[data-beat]').forEach(item => item.classList.toggle('active', Math.abs(Number(item.dataset.beat) - beat) < 0.18));
            const upcoming = [...pattern.querySelectorAll('[data-beat]')].map(item => ({ item, distance: (Number(item.dataset.beat) - beat + 4) % 4 })).sort((a,b) => a.distance - b.distance)[0];
            const tapButton = $('#transitionStrumTap');
            if (tapButton && upcoming) tapButton.textContent = upcoming.item.textContent === '↑' ? 'Удар ↑' : 'Удар ↓';
        }
        const progress = Math.min(1, (chordIndex + withinBar) / Math.max(1, sequence.length));
        $('#transitionProgressPercent').textContent = `${Math.floor(progress * 100)}%`;
        $('#transitionProgressBar').style.width = `${progress * 100}%`;
        beatAnimation = window.requestAnimationFrame(updateBeatVisual);
    }
    function onTempoBar(activeBar) {
        while (tempoBar < activeBar && !transitionComplete) {
            const previousIndex = chordIndex;
            const hit = tempoChordPassed;
            if (!hit) {
                $('#chordRail').children[previousIndex]?.classList.add('missed');
                streak = 0; tempoMissedCount += 1;
                updateStreakUI();
            }
            tempoChordPassed = false;
            chordIndex += 1;
            tempoBar += 1;
            if (chordIndex >= sequence.length) { finishExercise({ passed: tempoMissedCount === 0 }); return; }
            renderTransition();
            $('#transitionStatus').textContent = hit ? '✓ Всё правильно сыграно. Продолжайте!' : 'Аккорд пропущен — попробуй следующий';
        }
    }
    function stopBeat() {
        if (beatTimer) clearInterval(beatTimer);
        if (beatAnimation) cancelAnimationFrame(beatAnimation);
        beatTimer = beatAnimation = 0;
        $('#beatPulse').classList.remove('running', 'tick');
    }
    function handleRhythmTap() {
        if ($('#transitionScreen').hidden || mode !== 'tempo' || !beatContext) return;
        const pattern = song?.strumPattern || [];
        if (!pattern.length) return;
        const absoluteBeat = (beatContext.currentTime - beatOrigin) / (60 / Number($('#transitionTempo').value));
        const beat = absoluteBeat % 4;
        const nearest = pattern.reduce((best, stroke) => {
            const distance = Math.abs(stroke.beat - beat);
            return distance < best.distance ? { stroke, distance } : best;
        }, { stroke: null, distance: Infinity });
        const mark = [...document.querySelectorAll('#transitionStrumPattern [data-beat]')].find(item => Number(item.dataset.beat) === nearest.stroke?.beat);
        const targetBeat = Math.floor(absoluteBeat) + nearest.stroke.beat;
        if (nearest.distance <= .23 && targetBeat !== lastRhythmTapBeat) {
            lastRhythmTapBeat = targetBeat;
            rhythmTapHits += 1;
            rhythmTapTotal += 1;
            mark?.classList.add('tap-hit');
            $('#transitionStatus').textContent = `✓ Удар ${nearest.stroke.up ? 'вверх' : 'вниз'} попал в ритм · ${rhythmTapHits}/${rhythmTapTotal}`;
            tgHaptic('impact');
        } else if (nearest.distance > .23) {
            rhythmTapMisses += 1;
            rhythmTapTotal += 1;
            $('#transitionStatus').textContent = `Мимо ритма — ${rhythmTapHits}/${rhythmTapTotal}, держи пульс метронома`;
            $('#transitionScreen').classList.add('wrong-flash');
            setTimeout(() => $('#transitionScreen').classList.remove('wrong-flash'), 240);
        }
    }
    function showSoundHint(message) {
        const now = performance.now();
        if (now - lastSoundHintAt < 2200) return;
        lastSoundHintAt = now;
        $('#transitionStatus').textContent = message;
    }
    function stableChordDetected(chroma, notes, rms) {
        const thresholds = window.GuitarAudioAPI.thresholds;
        const now = performance.now();
        if (Number.isFinite(rms) && rms < thresholds.chordMinRms) {
            chordMatchFrames = 0;
            quietAudioSince ||= now;
            if (now - quietAudioSince > 950) showSoundHint('Слишком тихо — поднеси телефон ближе и сыграй аккорд увереннее.');
            return false;
        }
        quietAudioSince = 0;
        const match = window.GuitarAudioAPI.scoreChord(chroma, notes);
        const matched = match.score >= thresholds.chordMatch && match.activeNotes >= 2;
        chordMatchFrames = matched ? chordMatchFrames + 1 : 0;
        if (!matched) {
            chordMismatchSince ||= now;
            if (now - chordMismatchSince > 2600) showSoundHint('Не удалось разобрать аккорд — проверь аппликатуру и сыграй струны чище.');
            return false;
        }
        chordMismatchSince = 0;
        if (chordMatchFrames < thresholds.chordFrames) return false;
        chordMatchFrames = 0;
        return true;
    }
    function showWrongNoteHint() {
        if (wrongPitchLatched) return;
        wrongPitchLatched = true;
        stringPitchLatched = true;
        streak = 0;
        updateStreakUI();
        $('#transitionStatus').textContent = 'Эта нота не входит в аккорд — проверь струну и аппликатуру.';
        $('#transitionScreen').classList.add('wrong-flash');
        setTimeout(() => $('#transitionScreen').classList.remove('wrong-flash'), 280);
    }
    function checkChordPitch({ midi, chroma, attack, rms, reason }) {
        if ($('#transitionScreen').hidden || transitionComplete) return;
        if (audioDebugEnabled && chroma) $('#audioDebug').textContent = chroma.map((value, pc) => `${['C','C#','D','D#','E','F','F#','G','G#','A','A#','B'][pc]} ${value.toFixed(2)}`).join('   ');
        const exercise = $('#transitionScreen').dataset.exercise;
        if (Number.isFinite(rms) && rms < window.GuitarAudioAPI.thresholds.chordMinRms) {
            quietAudioSince ||= performance.now();
            if (performance.now() - quietAudioSince > 950) showSoundHint('Пока тихо — сыграй струну громче или приблизь микрофон.');
        } else quietAudioSince = 0;
        if (reason === 'unclear' && Number.isFinite(rms) && rms >= window.GuitarAudioAPI.thresholds.chordMinRms && !Number.isFinite(midi)) {
            showSoundHint(exercise === 'chords' && chordDrillStarted
                ? 'Слышу шум — сыграй только одну струну и заглуши остальные.'
                : 'Слышу шум — сыграй аккорд ровнее и заглуши лишние струны.');
        }
        const chord = sequence[chordIndex]; if (!chord) return;
        const shape = window.GuitarChords?.requireShape(chord);
        if (!shape) { $('#transitionStatus').textContent = `Аппликатура аккорда ${chord} пока не добавлена`; return; }
        const frets = shape.frets;
        const capo = song?.guide?.sections?.[currentSectionIndex]?.capo || 0;
        if (exercise === 'chords' && !chordDrillStarted) {
            const notes = window.GuitarChords.midiNotes(chord, BASE_MIDI, capo);
            if (!stableChordDetected(chroma, notes, rms)) return;
            chordDrillStarted = true;
            streak += 1;
            tgHaptic('success');
            if (streak === 3 || streak === 5 || streak % 10 === 0) {
                $('#transitionStreak').classList.remove('streak-burst');
                void $('#transitionStreak').offsetWidth;
                $('#transitionStreak').classList.add('streak-burst');
                tgHaptic('impact');
            }

            updateStreakUI();
            renderTransition();
            $('#transitionStatus').textContent = `✓ Аккорд ${chord} распознан. Теперь сыграйте струны по одной.`;
            $('#transitionScreen').classList.add('correct-flash');
            setTimeout(() => $('#transitionScreen').classList.remove('correct-flash'), 320);
            return;
        }
        if (exercise !== 'chords') {
            if (mode === 'tempo' && tempoChordPassed) return;
            const notes = window.GuitarChords.midiNotes(chord, BASE_MIDI, capo);
            if (!stableChordDetected(chroma, notes, rms)) return;
            passedStrings = new Set(frets.map((fret, index) => fret === null ? -1 : index).filter(index => index >= 0));
            const successMessage = `✓ Аккорд ${chord} распознан`;
            streak += 1; tgHaptic('success');
            if (streak === 3 || streak === 5 || streak % 10 === 0) {
                $('#transitionStreak').classList.remove('streak-burst');
                void $('#transitionStreak').offsetWidth;
                $('#transitionStreak').classList.add('streak-burst');
                tgHaptic('impact');
            }

            if (mode === 'tempo') {
                tempoChordPassed = true;
                $('#chordRail .rail-chord.current')?.classList.add('tempo-hit');
                renderTransition();
                $('#transitionStatus').textContent = successMessage;
                updateStreakUI();
                return;
            }
            if (chordIndex === sequence.length - 1) markExercise(exercise === 'song' ? 'song' : exercise === 'rhythm' ? 'rhythm' : 'transitions');
            if (autoAdvance) setTimeout(nextChord, 520); else { $('#transitionNextButton').hidden = false; $('#transitionNextButton').onclick = nextChord; }
            renderTransition();
            $('#chordRail').children[chordIndex]?.classList.add('passed');
            $('#transitionStatus').textContent = successMessage; return;
        }
        if (attack) { stringPitchLatched = false; wrongPitchLatched = false; }
        if (!Number.isFinite(midi)) { stringPitchLatched = false; return; }
        if (stringPitchLatched) return;
        const pitchClass = ((Math.round(midi) % 12) + 12) % 12;
        const candidates = frets.map((fret, index) => fret === null ? null : { index, midi: BASE_MIDI[index] + fret + capo }).filter(Boolean).filter(note => !passedStrings.has(note.index) && note.midi % 12 === pitchClass);
        const nearest = candidates.map(note => ({ ...note, targetMidi: note.midi + 12 * Math.round((midi - note.midi) / 12) })).sort((a, b) => Math.abs(midi - a.targetMidi) - Math.abs(midi - b.targetMidi))[0];
        if (!nearest) {
            const alreadyPassed = frets.some((fret, index) => fret !== null && passedStrings.has(index) && ((BASE_MIDI[index] + fret + capo) % 12) === pitchClass);
            if (alreadyPassed) { stringPitchLatched = true; return; }
            showWrongNoteHint(); return;
        }
        const cents = window.GuitarAudioAPI.centsFromNearest(midi, candidates.map(note => note.midi));
        if (Math.abs(cents) > window.GuitarAudioAPI.thresholds.centsTolerance) { showWrongNoteHint(); return; }
        const target = nearest.index;
        if (target < 0) {
            if (autoAdvance) $('#transitionStatus').textContent = 'Пока не совпало — сыграй следующую ноту аккорда';
            return;
        }
        passedStrings.add(target); streak += 1;
            if (streak === 3 || streak === 5 || streak % 10 === 0) {
                $('#transitionStreak').classList.remove('streak-burst');
                void $('#transitionStreak').offsetWidth;
                $('#transitionStreak').classList.add('streak-burst');
                tgHaptic('impact');
            }
        stringPitchLatched = true;
        tgHaptic('impact');
        const required = frets.map((fret, index) => fret === null ? -1 : index).filter(index => index >= 0);
        $('#transitionStatus').textContent = `✓ Струна ${6 - target} звучит верно`;
        updateStreakUI();
        $('#transitionScreen').classList.add('correct-flash'); setTimeout(() => $('#transitionScreen').classList.remove('correct-flash'), 240);
        drawDiagram(chord);
        $('#transitionStringMarks').children[target]?.classList.add('passed');
        if (passedStrings.size === required.length) {
            $('#transitionStatus').textContent = `✓ Аккорд ${chord}!`;
            $('#transitionChordName').classList.add('chord-complete');
            $('#chordRail').children[chordIndex]?.classList.add('passed');
            tgHaptic('success');
            const exerciseId = exercise === 'chords' ? 'chords' : exercise === 'song' ? 'song' : exercise === 'rhythm' ? 'rhythm' : 'transitions';
            if (chordIndex === sequence.length - 1) markExercise(exerciseId);
            if (autoAdvance) setTimeout(nextChord, 520);
            else { $('#transitionNextButton').hidden = false; $('#transitionNextButton').onclick = nextChord; }
        }
    }
    function nextChord() {
        $('#transitionChordName').classList.remove('chord-complete');
        passedStrings = new Set(); chordMatchFrames = 0; quietAudioSince = 0; chordMismatchSince = 0; stringPitchLatched = false; wrongPitchLatched = false; chordIndex += 1; $('#transitionNextButton').hidden = true;
        if (chordIndex >= sequence.length) finishExercise(); else renderTransition();
    }
    function finishExercise({ passed = true } = {}) {
        transitionComplete = true; stopBeat();
        if (mode === 'tempo' && passed) {
            const exercise = $('#transitionScreen').dataset.exercise;
            markExercise(exercise === 'song' ? 'song' : exercise === 'rhythm' ? 'rhythm' : 'transitions');
        }
        const progressPercent = passed ? 100 : (sequence.length ? Math.round((sequence.length - tempoMissedCount) / sequence.length * 100) : 0);
        $('#transitionProgressPercent').textContent = `${progressPercent}%`; $('#transitionProgressBar').style.width = `${progressPercent}%`;
        $('#transitionScreen').classList.toggle('exercise-passed', passed);
        $('#transitionScreen').classList.toggle('exercise-retry', !passed);
        $('#transitionStatus').textContent = passed
            ? $('#transitionScreen').dataset.exercise === 'rhythm' && rhythmTapTotal ? `Упражнение пройдено! Ритм: ${rhythmTapHits}/${rhythmTapTotal} 🔥` : 'Упражнение пройдено! Отличная серия 🔥'
            : 'Есть пропуски — повтори упражнение, чтобы пройти его';
        $('#transitionChordName').textContent = passed ? '✓' : '↻'; $('#transitionChordName').classList.toggle('chord-complete', passed);
        $('#transitionNextButton').hidden = false; $('#transitionNextButton').textContent = passed ? 'К плану обучения' : 'Повторить';
        $('#transitionNextButton').onclick = passed
            ? () => { $('#transitionScreen').hidden = true; courseScreen.hidden = false; fillCourse(); }
            : () => launchExercise($('#transitionScreen').dataset.exercise);
        if (passed) tgHaptic('success');
    }
    function tgHaptic(kind) {
        const h = window.Telegram?.WebApp?.HapticFeedback;
        if (!h) return;
        if (kind === 'success') h.notificationOccurred?.('success'); else h.impactOccurred?.('light');
    }
    function backToCourse() { stopBeat(); $('#transitionScreen').hidden = true; courseScreen.hidden = false; fillCourse(); }
    function closeVideoDialog() {
        const dialog = $('#courseVideoDialog');
        if (typeof dialog.close === 'function') dialog.close(); else dialog.removeAttribute('open');
    }

    $('#courseVideoClose').addEventListener('click', closeVideoDialog);
    $('#courseVideoDialog').addEventListener('click', event => { if (event.target === $('#courseVideoDialog')) closeVideoDialog(); });
    document.querySelector('[data-course-back]').addEventListener('click', () => { courseScreen.hidden = true; $('#songsScreen').hidden = false; });
    document.querySelector('[data-transition-back]').addEventListener('click', backToCourse);
    $('#transitionTunerButton').addEventListener('click', () => { $('#transitionScreen').hidden = true; $('#tunerScreen').hidden = false; });
    $('#transitionMicButton').addEventListener('click', () => window.GuitarRU?.startMicrophone());
    $('#transitionStrumTap').addEventListener('click', handleRhythmTap);
    $('#transitionAuto').addEventListener('change', event => { autoAdvance = event.target.checked; });
    $('#transitionTempo').addEventListener('input', () => { if (mode === 'tempo') startBeat({ preserveChord: true }); });
    document.querySelectorAll('[data-transition-mode]').forEach(button => button.addEventListener('click', () => {
        mode = button.dataset.transitionMode;
        document.querySelectorAll('[data-transition-mode]').forEach(item => item.classList.toggle('active', item === button));
        $('#transitionTempoControl').hidden = mode !== 'tempo';
        $('#transitionScreen').classList.toggle('tempo-mode', mode === 'tempo');
        if (mode === 'tempo') { streak = 0; tempoMissedCount = 0; startBeat(); }
        else stopBeat();
    }));

    window.GuitarTraining = {
        selectSong(value) { song = value; currentSectionIndex = 0; fillCourse(); },
        practiceChord(chord) { if (!song) return false; launchCourseExercise('chords', 0, chord); return true; },
        startFullPerformance() { if (!song) return false; launchCourseExercise('song', null); return true; },
        setSongPracticeStatus,
        markSongSectionDone,
        screenChanged(screenId) { if (screenId !== 'transitionScreen') stopBeat(); },
        onAudioFrame: checkChordPitch
    };
})();
