// Струны перечислены от самой толстой (6) к самой тонкой (1).
// Строй указан для конкретной табовой или аккордной версии из источника.
const SONGS = [
    {
        id: 'kish-kukla-kolduna',
        yandexWidget: 'https://music.yandex.ru/iframe/#track/7019257/50685843',
        artist: 'Король и Шут',
        title: 'Кукла колдуна',
        difficulty: 'intermediate',
        difficultyLabel: 'Средняя',
        keyLabel: 'D minor (Dm)',
        tuningName: 'Стандартный строй',
        notes: ['E', 'A', 'D', 'G', 'B', 'E'],
        tempo: 128,
        beatsPerChord: 4,
        meter: '4/4',
        strumPattern: [{ beat: 0, up: false }, { beat: 1, up: false }, { beat: 1.5, up: true }, { beat: 2.5, up: true }, { beat: 3, up: false }, { beat: 3.5, up: true }],
        note: 'E A D G B E, без каподастра. Учебная аккордовая версия; вступительный рифф в точную табулатуру не превращён.',
        sourceLabel: 'Songparts: аранжировки и строй',
        sourceUrl: 'https://songparts.com/ru/songs/%D0%BA%D0%BE%D1%80%D0%BE%D0%BB%D1%8C-%D0%B8-%D1%88%D1%83%D1%82/%D0%BA%D1%83%D0%BA%D0%BB%D0%B0-%D0%BA%D0%BE%D0%BB%D0%B4%D1%83%D0%BD%D0%B0',
        guide: {
            section: 'Куплет · полный цикл ×4',
            description: 'Аккордовое сопровождение в ре миноре. Вступительный рифф в записи — отдельная мелодия; он не подменяется аккордами и пока не включён в этот аккомпанемент.',
            chords: ['Dm', 'Dm', 'Gm', 'A'],
            lessonChords: ['Dm', 'Dm', 'Gm', 'A'],
            sections: [
                { name: 'Вступление · аккордовый вариант, 4 такта', chords: ['Dm', 'Dm', 'Gm', 'A'] },
                { name: 'Куплет · цикл ×4', chords: ['Dm', 'F', 'Gm', 'A', 'Dm', 'F', 'Gm', 'A', 'Dm', 'F', 'Gm', 'A', 'Dm', 'F', 'Gm', 'A'] },
                { name: 'Припев · цикл ×2', chords: ['Gm', 'A', 'Dm', 'Dm', 'Gm', 'A', 'Dm', 'Dm'] },
                { name: 'Бридж', chords: ['Bb', 'C', 'F', 'Bb', 'Gm', 'A', 'A7', 'A7'] }
            ],
            chordSourceLabel: 'Аккорды и порядок вступления',
            chordSourceUrl: 'https://music.sneznyj.com/songs/kukla-kolduna/'
        }
    },
    {
        id: 'kino-gruppa-krovi',
        yandexWidget: 'https://music.yandex.ru/iframe/#track/5307396/38633712',
        artist: 'Кино',
        title: 'Группа крови',
        difficulty: 'intermediate',
        difficultyLabel: 'Средняя',
        keyLabel: 'F♯ minor (F#m)',
        tuningName: 'Стандартный строй',
        notes: ['E', 'A', 'D', 'G', 'B', 'E'],
        tempo: 120,
        beatsPerChord: 4,
        meter: '4/4',
        strumPattern: [{ beat: 0, up: false }, { beat: 0.5, up: true }, { beat: 1, up: false }, { beat: 1.5, up: true }, { beat: 2, up: false }, { beat: 2.5, up: true }, { beat: 3, up: false }, { beat: 3.5, up: true }],
        note: 'Струны остаются E A D G B E. Для близкого совпадения с архивной записью можно выбрать A≈425 Гц; точная высота конкретного мастера может отличаться.',
        referenceOptions: [425, 440],
        referenceAHz: 440,
        sourceLabel: 'Songparts: аранжировки и строй',
        sourceUrl: 'https://songparts.com/ru/songs/%D0%BA%D0%B8%D0%BD%D0%BE/%D0%B3%D1%80%D1%83%D0%BF%D0%BF%D0%B0-%D0%BA%D1%80%D0%BE%D0%B2%D0%B8',
        guide: {
            section: 'Куплет · полный',
            description: 'Куплет: F#m → C#m → F#m → E, цикл повторяется по строкам. Для открытых аппликатур поставь каподастр на 2-й лад и играй Em → Bm → Em → D. Высота записи может отличаться от стандартного камертона, поэтому эталон A=425 Гц оставлен отдельным переключателем.',
            chords: ['F#m', 'C#m', 'F#m', 'E', 'F#m', 'C#m', 'F#m', 'E'],
            lessonChords: ['F#m', 'C#m', 'F#m', 'E'],
            sections: [
                { name: 'Куплет · оригинальные аккорды', chords: ['F#m', 'C#m', 'F#m', 'E', 'F#m', 'C#m', 'F#m', 'E'] },
                { name: 'Куплет · каподастр 2, формы Em', chords: ['Em', 'Bm', 'Em', 'D', 'Em', 'Bm', 'Em', 'D'], capo: 2 },
                { name: 'Припев · полный', chords: ['F#m', 'C#m', 'Bm', 'E', 'F#m', 'C#m', 'Bm', 'E', 'F#m'] },
                { name: 'Припев · формы Em, каподастр 2', chords: ['Em', 'Bm', 'Am', 'D', 'Em', 'Bm', 'Am', 'D', 'Em'], capo: 2 }
            ],
            chordSourceLabel: 'Аккорды и разбор песни',
            chordSourceUrl: 'https://akkords.pro/songs/kino/gruppa-krovi/'
        }
    },
    {
        id: 'basta-vypusknoy',
        artist: 'Баста',
        title: 'Выпускной (Медлячок)',
        difficulty: 'intermediate',
        difficultyLabel: 'Средняя',
        keyLabel: 'B minor (Bm)',
        tuningName: 'Стандартный строй',
        notes: ['E', 'A', 'D', 'G', 'B', 'E'],
        tempo: 76,
        beatsPerChord: 3,
        meter: '6/8',
        strumPattern: [{ beat: 0, up: false }, { beat: 0.5, up: true }, { beat: 1, up: false }, { beat: 1.5, up: true }, { beat: 2, up: false }, { beat: 2.5, up: true }],
        note: 'Струны E A D G B E. Исходный припев в Bm играется без каподастра; удобная версия Am звучит в исходной высоте с каподастром на 2-м ладу.',
        sourceLabel: 'Табы и аккорды: аранжировка и строй',
        sourceUrl: 'https://donshar.ru/basta-medlyachok-taby-dlya-gitary/',
        guide: {
            section: 'Припев · полный цикл',
            description: 'Выбери исходную тональность Bm без каподастра или удобные формы Am с каподастром на 2-м ладу: обе звучат в высоте оригинала.',
            chords: ['Bm', 'G', 'A', 'F#', 'G', 'Em', 'F#'],
            lessonChords: ['Bm', 'G', 'A', 'F#', 'G', 'Em', 'F#'],
            sections: [
                { name: 'Куплет · оригинал Bm, без каподастра', chords: ['Bm', 'A', 'G', 'A', 'Bm', 'A', 'G', 'F#'] },
                { name: 'Куплет · формы Am, каподастр 2', chords: ['Am', 'G', 'F', 'G', 'Am', 'G', 'F', 'E'], capo: 2 },
                { name: 'Припев · оригинал Bm, цикл ×2', chords: ['Bm', 'G', 'A', 'F#', 'G', 'Em', 'F#', 'Bm', 'G', 'A', 'F#', 'G', 'Em', 'F#'] },
                { name: 'Припев · формы Am, каподастр 2', chords: ['Am', 'F', 'G', 'E', 'F', 'Dm', 'E', 'Am', 'F', 'G', 'E', 'F', 'Dm', 'E'], capo: 2 }
            ],
            chordSourceLabel: 'Аккорды и учебный разбор',
            chordSourceUrl: 'https://nagitaru.ru/medlyachok-basta-akkordyi/'
        }
    },
    {
        id: 'kino-zvezda-po-imeni-solntse',
        yandexWidget: 'https://music.yandex.ru/iframe/#track/10030/38634573',
        artist: 'Кино',
        title: 'Звезда по имени Солнце',
        difficulty: 'beginner',
        difficultyLabel: 'Начальная',
        keyLabel: 'A minor (Am)',
        tuningName: 'Стандартный строй',
        notes: ['E', 'A', 'D', 'G', 'B', 'E'],
        tempo: 120,
        beatsPerChord: 4,
        meter: '4/4',
        strumPattern: [{ beat: 0, up: false }, { beat: 0.5, up: true }, { beat: 1, up: false }, { beat: 1.5, up: true }, { beat: 2, up: false }, { beat: 2.5, up: true }, { beat: 3, up: false }, { beat: 3.5, up: true }],
        note: 'Учебная версия использует открытые аккорды в стандартном строе.',
        sourceLabel: 'Аккорды и разбор для начинающих',
        sourceUrl: 'https://akkords.pro/songs/kino/zvezda-po-imeni-solnce/',
        guide: {
            section: 'Куплет · полный ×2',
            description: 'Стандартный строй и открытые аккорды. Куплет и припев имеют разные последовательности; выбранная часть целиком проигрывается гитарными семплами.',
            chords: ['Am', 'C', 'Dm', 'G'],
            lessonChords: ['Am', 'C', 'Dm', 'G'],
            sections: [
                { name: 'Куплет · полный ×2', chords: ['Am', 'Am', 'C', 'C', 'Dm', 'Dm', 'G', 'G', 'Am', 'Am', 'C', 'C', 'Dm', 'Dm', 'G', 'G'] },
                { name: 'Припев · полный', chords: ['Dm', 'Dm', 'Am', 'Am', 'Dm7', 'Dm7'] },
                { name: 'Вступление · аккордовый фрагмент', chords: ['Dm7', 'Dm7', 'Dm7', 'Dm7', 'Am', 'Am'] }
            ],
            chordSourceLabel: 'Аккорды для начинающих',
            chordSourceUrl: 'https://akkords.pro/songs/kino/zvezda-po-imeni-solnce/'
        }
    },
    {
        id: 'kino-pachka-sigaret',
        yandexWidget: 'https://music.yandex.ru/iframe/#track/5307396/38634578',
        artist: 'Кино',
        title: 'Пачка сигарет',
        difficulty: 'beginner',
        difficultyLabel: 'Начальная',
        keyLabel: 'E minor (Em)',
        tuningName: 'Стандартный строй',
        notes: ['E', 'A', 'D', 'G', 'B', 'E'],
        tempo: 88,
        beatsPerChord: 4,
        meter: '4/4',
        strumPattern: [{ beat: 0, up: false }, { beat: 1, up: true }, { beat: 2, up: false }, { beat: 3, up: true }],
        note: 'Открытый вариант аккордов для начинающих в стандартном строе.',
        sourceLabel: 'Аккорды без баррэ для новичков',
        sourceUrl: 'https://musicaccord.ru/songs/kino-pachka-sigaret/',
        guide: {
            section: 'Куплет · полный',
            description: 'Играй открытый круг Am → C → D → Em. Урок ведёт по басовым нотам каждого аккорда и даёт сверить высоту звука через микрофон.',
            chords: ['Am', 'C', 'D', 'Em'],
            lessonChords: ['Am', 'C', 'D', 'Em'],
            sections: [
                { name: 'Куплет · полный', chords: ['Em', 'Am', 'C', 'D', 'Em', 'Am', 'C', 'D', 'Em', 'Am', 'C', 'D', 'Em', 'Am', 'C', 'D', 'Em'] },
                { name: 'Припев · полный', chords: ['Am', 'C', 'D', 'Em', 'Am', 'C', 'D', 'Em', 'Am', 'C', 'D', 'Em', 'Am', 'C', 'D', 'Em'] },
                { name: 'Вступление · цикл ×4', chords: ['Am', 'C', 'D', 'Em', 'Am', 'C', 'D', 'Em', 'Am', 'C', 'D', 'Em', 'Am', 'C', 'D', 'Em'] }
            ],
            chordSourceLabel: 'Аккорды без баррэ',
            chordSourceUrl: 'https://musicaccord.ru/songs/kino-pachka-sigaret/'
        }
    }
];

