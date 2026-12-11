(() => {
    const $ = selector => document.querySelector(selector);
    const screen = $('#songPracticeScreen');
    if (!screen) return;

    const SCHEDULER_MS = 25;
    const LOOKAHEAD_SECONDS = 0.12;
    const DEFAULT_TEMPO_PERCENT = 70;
    let song = null;
    let fullSongMode = false;
    let sections = [];
    let sectionIndex = 0;
    let chords = [];
    let chordIndex = 0;
    let context = null;
    let scheduler = 0;
    let frame = 0;
    let playing = false;
    let playStartTime = 0;
    let activeBpm = 80;
    let savedBeatPosition = 0;
    let nextClickTime = 0;
    let nextClickBeat = 0;
    let lastVisualBeat = -1;
    let lastPreviewedChord = -1;
    let practiceStage = 'listen';
    const practiceStages = ['listen', 'chords', 'rhythm', 'together', 'full'];

    function currentSection() { return sections[sectionIndex] || {}; }
    function beatsPerChord() { return Math.max(1, Number(song?.beatsPerChord) || 4); }
    function beatsPerBar() {
        const [top = '4', bottom = '4'] = String(song?.meter || '4/4').split('/');
        const count = Number(top) || 4;
        return bottom === '8' ? Math.max(1, Math.ceil(count / 2)) : count;
    }
    function bpm() { return Math.max(30, Math.round((Number(song?.tempo) || 80) * Number($('#songTempoSlider').value) / 100)); }
    function progressKey() { return `guitarru:course-progress`; }
    function sectionIsDone(index) {
        try { return Boolean(JSON.parse(localStorage.getItem(progressKey()) || '{}')[song?.id]?.[`song-section-${index}`]); }
        catch { return false; }
    }

    function selectSong(value) {
        pause();
        fullSongMode = false;
        song = value;
        sections = song?.guide?.sections?.length ? song.guide.sections : song?.guide ? [{ name: song.guide.section || 'Аккордовая версия', description: song.guide.description, chords: song.guide.lessonChords || song.guide.chords || [] }] : [];
        sectionIndex = 0;
        $('#songTempoSlider').value = String(song?.trainingTempoPercent || DEFAULT_TEMPO_PERCENT);
    }

    function open(value = song, requestedSectionIndex = null) {
        if (value) selectSong(value);
        if (!song || !sections.length) return;
        fullSongMode = false;
        const nextSectionIndex = sections.findIndex((_, index) => !sectionIsDone(index));
        sectionIndex = Number.isInteger(requestedSectionIndex) ? Math.max(0, Math.min(requestedSectionIndex, sections.length - 1)) : nextSectionIndex >= 0 ? nextSectionIndex : 0;
        showPracticeScreen();
    }

    function openFull(value = song) {
        if (value) selectSong(value);
        if (!song || !sections.length) return;
        fullSongMode = true;
        sectionIndex = 0;
        showPracticeScreen();
    }

    function showPracticeScreen() {
        $('#songPracticeTitle').textContent = song.title;
        $('#songPracticeArtist').textContent = song.artist;
        practiceStage = fullSongMode ? 'full' : 'listen';
        $('#songPracticeScreen .course-kicker').textContent = fullSongMode ? 'ИГРАЕМ ПЕСНЮ ЦЕЛИКОМ' : 'РЕПЕТИЦИЯ ПЕСНИ';
        renderSection();
        updatePracticeStages();
        window.GuitarTraining?.setSongPracticeStatus(false);
        window.GuitarRU?.showScreen('songPracticeScreen');
    }

    function close() {
        pause();
        window.GuitarRU?.showScreen('courseScreen');
    }

    function updatePracticeStages() {
        document.querySelectorAll('[data-practice-stage]').forEach(button => {
            const index = practiceStages.indexOf(button.dataset.practiceStage);
            const current = practiceStages.indexOf(practiceStage);
            button.classList.toggle('active', index === current);
            button.classList.toggle('done', index < current);
        });
        const hints = {
            listen: 'Послушай часть целиком и следи за аккордами.',
            chords: 'Играй только смены аккордов под внутренний бой.',
            rhythm: 'Следи за стрелками и отбивай рисунок боя.',
            together: 'Играй аккорды и бой вместе на выбранном темпе.',
            full: 'Полное исполнение: аккорды, бой и ритм.'
        };
        $('#songPracticeHint').textContent = hints[practiceStage];
    }
    function setPracticeStage(stage) {
        if (!practiceStages.includes(stage)) return;
        practiceStage = stage;
        updatePracticeStages();
        if (stage === 'full') {
            pause();
            window.GuitarTraining?.startFullPerformance?.();
            return;
        }
        if (stage === 'listen' || stage === 'together') {
            lastPreviewedChord = -1;
            if (!playing) play();
        } else {
            pause();
            $('#songPracticeHint').textContent = stage === 'chords' ? 'Теперь меняй аккорды по подсветке.' : 'Теперь отбивай бой по стрелкам.';
        }
    }

    function renderSection() {
        pause();
        const section = currentSection();
        chords = fullSongMode ? sections.flatMap(item => item.chords || []) : [...(section.chords || [])];
        chordIndex = 0; savedBeatPosition = 0; lastVisualBeat = -1; lastPreviewedChord = -1;
        $('#songSectionName').textContent = fullSongMode ? 'Вся песня' : section.name || `Часть ${sectionIndex + 1}`;
        $('#songSectionDescription').textContent = fullSongMode ? 'Части и деление на аккорды сохраняются в оригинальном порядке.' : section.description || 'Играй аккорды в указанном порядке под пульс песни.';
        $('#songSectionProgress').textContent = fullSongMode ? `${sections.length} частей` : `${sectionIndex + 1} / ${sections.length}`;
        $('#songSectionTabs').style.display = fullSongMode ? 'none' : '';
        $('#songSectionTabs').replaceChildren(...sections.map((item, index) => {
            const button = document.createElement('button');
            button.type = 'button'; button.className = 'song-section-tab';
            button.classList.toggle('active', index === sectionIndex);
            button.classList.toggle('done', sectionIsDone(index));
            button.setAttribute('aria-pressed', String(index === sectionIndex));
            button.textContent = item.name || `Часть ${index + 1}`;
            button.addEventListener('click', () => { sectionIndex = index; renderSection(); });
            return button;
        }));
        $('#songChordSequence').replaceChildren(...chords.map((chord, index) => {
            const item = document.createElement('div'); item.className = 'song-chord'; item.dataset.index = String(index);
            const number = document.createElement('small'); number.textContent = String(index + 1).padStart(2, '0');
            const name = document.createElement('strong'); name.textContent = chord;
            const diagram = window.GuitarChords?.renderChordDiagram(chord, { size: 'small' });
            const check = document.createElement('i'); check.textContent = '✓';
            item.append(number, name);
            if (diagram) { const wrap = document.createElement('span'); wrap.className = 'song-chord-diagram'; wrap.append(diagram); item.append(wrap); }
            item.append(check);
            return item;
        }));
        const pattern = song?.strumPattern || [];
        $('#songStrumPattern').replaceChildren(...pattern.map((stroke, index) => {
            const item = document.createElement('span'); item.className = `song-strum-mark${stroke.up ? ' up' : ''}`;
            item.dataset.beat = String(stroke.beat);
            item.textContent = stroke.up ? '↑' : '↓';
            item.setAttribute('aria-label', `${stroke.up ? 'Вверх' : 'Вниз'}, удар ${index + 1}`);
            return item;
        }));
        $('#songPracticeHint').textContent = chords.length ? 'Аккорды будут сменяться в темпе песни' : 'Для этой части пока не указана последовательность аккордов';
        $('#songPlayToggle').disabled = chords.length === 0;
        $('#songRestartButton').disabled = chords.length === 0;
        updateTempoLabel(); updatePosition(0);
    }

    function updateTempoLabel() {
        $('#songTempoLabel').textContent = `${$('#songTempoSlider').value}% · ${bpm()} BPM`;
    }

    async function play() {
        if (playing || !chords.length) return;
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (!AudioContextClass) { $('#songPracticeHint').textContent = 'Метроном недоступен в этом браузере'; return; }
        try {
            context ||= new AudioContextClass();
            await context.resume();
        } catch { $('#songPracticeHint').textContent = 'Не удалось запустить звук'; return; }
        if (savedBeatPosition >= chords.length * beatsPerChord()) savedBeatPosition = 0;
        playing = true;
        activeBpm = bpm();
        previewCurrentChord(Math.min(chordIndex, chords.length - 1));
        playStartTime = context.currentTime;
        nextClickBeat = Math.ceil(savedBeatPosition - 0.0001);
        nextClickTime = context.currentTime + Math.max(0, nextClickBeat - savedBeatPosition) * 60 / activeBpm;
        $('#songPlayToggle i').textContent = 'Ⅱ';
        $('#songPlayToggle span').textContent = 'Пауза';
        $('#songBeatState').textContent = 'ИГРАЕМ';
        $('#songPracticeHint').textContent = 'Смотри на подсвеченный аккорд и держи пульс';
        scheduler = window.setInterval(scheduleClicks, SCHEDULER_MS);
        frame = window.requestAnimationFrame(updatePlayback);
    }

    function elapsedBeats() {
        return savedBeatPosition + (playing && context ? (context.currentTime - playStartTime) * activeBpm / 60 : 0);
    }

    function pause() {
        if (playing) savedBeatPosition = elapsedBeats();
        playing = false;
        if (scheduler) window.clearInterval(scheduler);
        if (frame) window.cancelAnimationFrame(frame);
        scheduler = frame = 0;
        $('#songPlayToggle i').textContent = '▶';
        $('#songPlayToggle span').textContent = 'Играть';
        if ($('#songBeatState')) $('#songBeatState').textContent = savedBeatPosition ? 'ПАУЗА' : 'ГОТОВ К ИГРЕ';
        if ($('#songBarBeat')) updatePosition(savedBeatPosition);
    }

    function restart() {
        const resumeAfterRestart = playing;
        pause(); savedBeatPosition = 0; lastVisualBeat = -1; updatePosition(0);
        if (resumeAfterRestart) play();
    }

    function scheduleClicks() {
        if (!context || context.state !== 'running') return;
        const duration = 60 / activeBpm;
        const endBeat = chords.length * beatsPerChord();
        while (nextClickTime < context.currentTime + LOOKAHEAD_SECONDS && nextClickBeat < endBeat) {
            const accented = nextClickBeat % beatsPerBar() === 0;
            scheduleClick(nextClickTime, accented);
            nextClickBeat += 1; nextClickTime += duration;
        }
    }

    function scheduleClick(time, accented) {
        const oscillator = context.createOscillator();
        const gain = context.createGain();
        oscillator.type = 'sine'; oscillator.frequency.value = accented ? 988 : 740;
        gain.gain.setValueAtTime(0.0001, time);
        gain.gain.exponentialRampToValueAtTime(accented ? 0.07 : 0.04, time + 0.004);
        gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.05);
        oscillator.connect(gain).connect(context.destination);
        oscillator.start(time); oscillator.stop(time + 0.055);
    }

    function updatePlayback() {
        if (!playing || !context || screen.hidden) return;
        const position = elapsedBeats();
        const endBeat = chords.length * beatsPerChord();
        if (position >= endBeat) { completeSection(); return; }
        updatePosition(position);
        frame = window.requestAnimationFrame(updatePlayback);
    }

    function previewCurrentChord(index) {
        if (!['together', 'full'].includes(practiceStage)) return;
        const chord = chords[index];
        if (!chord || index === lastPreviewedChord) return;
        lastPreviewedChord = index;
        window.GuitarAudioPreview?.(chord, { capo: currentSection().capo || 0 }).catch?.(() => {});
    }

    function updatePosition(position) {
        const endBeat = chords.length * beatsPerChord();
        const bounded = Math.max(0, Math.min(position, endBeat));
        const beat = Math.floor(bounded);
        const nextChordIndex = Math.min(chords.length - 1, Math.floor(beat / beatsPerChord()));
        if (chords.length && nextChordIndex !== chordIndex) {
            chordIndex = nextChordIndex;
            previewCurrentChord(chordIndex);
            const current = $('#songChordSequence').children[chordIndex];
            current?.scrollIntoView?.({ behavior: 'smooth', block: 'nearest', inline: 'center' });
        }
        [...$('#songChordSequence').children].forEach((item, index) => {
            item.classList.toggle('active', index === nextChordIndex && bounded < endBeat);
            item.classList.toggle('passed', index < nextChordIndex || bounded >= endBeat);
        });
        const currentBeat = beat % beatsPerBar();
        $('#songBarBeat').textContent = `ТАКТ ${Math.floor(beat / beatsPerBar()) + 1} · ДОЛЯ ${currentBeat + 1}`;
        $('#songSectionName').classList.toggle('beat-flash', playing && beat !== lastVisualBeat);
        if (beat !== lastVisualBeat) {
            lastVisualBeat = beat;
            const bar = $('#songBarBeat'); bar.classList.remove('tick'); void bar.offsetWidth; bar.classList.add('tick');
        }
        const patternPulse = beat + (bounded % 1);
        $('#songStrumPattern').querySelectorAll('[data-beat]').forEach(item => {
            item.classList.toggle('active', playing && Math.abs(Number(item.dataset.beat) - (patternPulse % beatsPerBar())) < 0.2);
        });
        const progress = endBeat ? bounded / endBeat : 0;
        $('#songPlaybackProgress').style.width = `${progress * 100}%`;
    }

    function completeSection() {
        pause();
        savedBeatPosition = chords.length * beatsPerChord();
        updatePosition(savedBeatPosition);
        if (fullSongMode) {
            $('#songBeatState').textContent = 'ПЕСНЯ ПРОЙДЕНА';
            $('#songPracticeHint').textContent = 'Отлично! Ты сыграл песню целиком.';
            sections.forEach((_, index) => window.GuitarTraining?.markSongSectionDone(index));
            window.GuitarTraining?.setSongPracticeStatus(true);
        } else {
            $('#songBeatState').textContent = 'ЧАСТЬ ПРОЙДЕНА';
            $('#songPracticeHint').textContent = 'Отлично! Выбери следующую часть или повтори эту';
            $('#songSectionTabs').children[sectionIndex]?.classList.add('done');
            window.GuitarTraining?.markSongSectionDone(sectionIndex);
        }
    }

    document.querySelectorAll('[data-practice-stage]').forEach(button => button.addEventListener('click', () => setPracticeStage(button.dataset.practiceStage)));
    $('#songPracticeBack').addEventListener('click', close);
    $('#songPlayToggle').addEventListener('click', () => playing ? pause() : play());
    $('#songRestartButton').addEventListener('click', restart);
    $('#songTempoSlider').addEventListener('input', () => {
        const resume = playing;
        if (resume) pause();
        updateTempoLabel();
        if (resume) play();
    });
    document.addEventListener('visibilitychange', () => { if (document.hidden && playing) pause(); });
    window.addEventListener('pagehide', pause);

    window.GuitarSongView = { selectSong, open, openFull, close };
})();
