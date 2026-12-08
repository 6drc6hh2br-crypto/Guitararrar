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
        tuningName: 'Стандартный строй',
        notes: ['E', 'A', 'D', 'G', 'B', 'E'],
        note: 'E A D G B E, без каподастра. Учебная аккордовая версия; вступительный рифф в точную табулатуру не превращён.',
        sourceLabel: 'Songparts: аранжировки и строй',
        sourceUrl: 'https://songparts.com/ru/songs/%D0%BA%D0%BE%D1%80%D0%BE%D0%BB%D1%8C-%D0%B8-%D1%88%D1%83%D1%82/%D0%BA%D1%83%D0%BA%D0%BB%D0%B0-%D0%BA%D0%BE%D0%BB%D0%B4%D1%83%D0%BD%D0%B0',
        guide: {
            section: 'Вступление · аккордовая версия',
            description: 'Учебное аккордовое сопровождение: Dm → Dm → Gm → A. В оригинальном вступлении также звучит отдельный мелодический рифф; это не точная табулатура риффа.',
            chords: ['Dm', 'Dm', 'Gm', 'A'],
            lessonChords: ['Dm', 'Dm', 'Gm', 'A'],
            sections: [
                { name: 'Вступление', chords: ['Dm', 'Dm', 'Gm', 'A'] },
                { name: 'Куплет', chords: ['Dm', 'F', 'Gm', 'A'] },
                { name: 'Припев', chords: ['Gm', 'A', 'Dm', 'Dm'] }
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
        tuningName: 'Стандартный строй',
        notes: ['E', 'A', 'D', 'G', 'B', 'E'],
        note: 'Струны остаются E A D G B E. Для близкого совпадения с архивной записью можно выбрать A≈425 Гц; точная высота конкретного мастера может отличаться.',
        referenceOptions: [425, 440],
        referenceAHz: 425,
        sourceLabel: 'Songparts: аранжировки и строй',
        sourceUrl: 'https://songparts.com/ru/songs/%D0%BA%D0%B8%D0%BD%D0%BE/%D0%B3%D1%80%D1%83%D0%BF%D0%BF%D0%B0-%D0%BA%D1%80%D0%BE%D0%B2%D0%B8',
        guide: {
            section: 'Куплет · учебный круг',
            description: 'Аккордовый вариант в оригинальной тональности: F#m → C#m → F#m → E. Для открытых аппликатур можно поставить каподастр на 2-й лад и играть Em → Bm → Em → D.',
            chords: ['F#m', 'C#m', 'F#m', 'E', 'F#m', 'C#m', 'F#m', 'E'],
            lessonChords: ['F#m', 'C#m', 'F#m', 'E'],
            sections: [
                { name: 'Куплет · оригинальная тональность', chords: ['F#m', 'C#m', 'F#m', 'E'] },
                { name: 'Куплет · каподастр 2, формы Em', chords: ['Em', 'Bm', 'Em', 'D'], capo: 2 },
                { name: 'Припев', chords: ['F#m', 'C#m', 'Bm', 'E'] }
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
        tuningName: 'Стандартный строй',
        notes: ['E', 'A', 'D', 'G', 'B', 'E'],
        note: 'Струны E A D G B E. Исходный припев в Bm играется без каподастра; удобная версия Am звучит в исходной высоте с каподастром на 2-м ладу.',
        sourceLabel: 'Табы и аккорды: аранжировка и строй',
        sourceUrl: 'https://donshar.ru/basta-medlyachok-taby-dlya-gitary/',
        guide: {
            section: 'Припев · учебный круг',
            description: 'Выбери исходную тональность Bm без каподастра или удобные формы Am с каподастром на 2-м ладу: обе звучат в высоте оригинала.',
            chords: ['Bm', 'G', 'A', 'F#', 'G', 'Em', 'F#'],
            lessonChords: ['Bm', 'G', 'A', 'F#', 'G', 'Em', 'F#'],
            sections: [
                { name: 'Припев · оригинал Bm, без каподастра', chords: ['Bm', 'G', 'A', 'F#', 'G', 'Em', 'F#'] },
                { name: 'Припев · простые формы Am, каподастр 2', chords: ['Am', 'F', 'G', 'E', 'F', 'Dm', 'E'], capo: 2 },
                { name: 'Куплет · учебный круг', chords: ['Am', 'C', 'Em', 'Am'], capo: 2 }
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
        tuningName: 'Стандартный строй',
        notes: ['E', 'A', 'D', 'G', 'B', 'E'],
        note: 'Учебная версия использует открытые аккорды в стандартном строе.',
        sourceLabel: 'Аккорды и разбор для начинающих',
        sourceUrl: 'https://akkords.pro/songs/kino/zvezda-po-imeni-solnce/',
        guide: {
            section: 'Круг аккордов · учебная версия',
            description: 'Начни с открытого круга Am → C → Dm → G. В уроке можно послушать учебные ноты аккордов и сверить свою ноту через микрофон.',
            chords: ['Am', 'C', 'Dm', 'G'],
            lessonChords: ['Am', 'C', 'Dm', 'G'],
            sections: [
                { name: 'Куплет', chords: ['Am', 'C', 'Dm', 'G'] },
                { name: 'Учебный круг ×2', chords: ['Am', 'C', 'Dm', 'G', 'Am', 'C', 'Dm', 'G'] }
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
        tuningName: 'Стандартный строй',
        notes: ['E', 'A', 'D', 'G', 'B', 'E'],
        note: 'Открытый вариант аккордов для начинающих в стандартном строе.',
        sourceLabel: 'Аккорды без баррэ для новичков',
        sourceUrl: 'https://musicaccord.ru/songs/kino-pachka-sigaret/',
        guide: {
            section: 'Припев · учебный круг',
            description: 'Играй открытый круг Am → C → D → Em. Урок ведёт по басовым нотам каждого аккорда и даёт сверить высоту звука через микрофон.',
            chords: ['Am', 'C', 'D', 'Em'],
            lessonChords: ['Am', 'C', 'D', 'Em'],
            sections: [
                { name: 'Куплет и припев · круг', chords: ['Am', 'C', 'D', 'Em'] },
                { name: 'Учебный круг ×2', chords: ['Am', 'C', 'D', 'Em', 'Am', 'C', 'D', 'Em'] }
            ],
            chordSourceLabel: 'Аккорды без баррэ',
            chordSourceUrl: 'https://musicaccord.ru/songs/kino-pachka-sigaret/'
        }
    }
];

