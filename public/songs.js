// Струны перечислены от самой толстой (6) к самой тонкой (1).
// Строй указан для конкретной табовой или аккордной версии из источника.
const SONGS = [
    {
        id: 'kish-kukla-kolduna',
        artist: 'Король и Шут',
        title: 'Кукла колдуна',
        tuningName: 'Стандартный строй',
        notes: ['E', 'A', 'D', 'G', 'B', 'E'],
        note: 'Строй Standard указан для опубликованной табовой версии.',
        sourceLabel: 'Songparts: аранжировки и строй',
        sourceUrl: 'https://songparts.com/ru/songs/%D0%BA%D0%BE%D1%80%D0%BE%D0%BB%D1%8C-%D0%B8-%D1%88%D1%83%D1%82/%D0%BA%D1%83%D0%BA%D0%BB%D0%B0-%D0%BA%D0%BE%D0%BB%D0%B4%D1%83%D0%BD%D0%B0',
        guide: {
            section: 'Вступление',
            description: 'Сыграй Dm → Gm → A четыре раза. Подсказки синхронизируются с выбранной аудиозаписью после разметки смен аккордов.',
            chords: ['Dm', 'Gm', 'A', 'Dm', 'Gm', 'A', 'Dm', 'Gm', 'A', 'Dm', 'Gm', 'A'],
            chordSourceLabel: 'Аккорды и порядок вступления',
            chordSourceUrl: 'https://akkords.pro/songs/korol-i-shut/kukla-kolduna/'
        }
    },
    {
        id: 'kino-gruppa-krovi',
        artist: 'Кино',
        title: 'Группа крови',
        tuningName: 'Стандартный строй',
        notes: ['E', 'A', 'D', 'G', 'B', 'E'],
        note: 'Строй Standard указан для опубликованной табовой версии.',
        sourceLabel: 'Songparts: аранжировки и строй',
        sourceUrl: 'https://songparts.com/ru/songs/%D0%BA%D0%B8%D0%BD%D0%BE/%D0%B3%D1%80%D1%83%D0%BF%D0%BF%D0%B0-%D0%BA%D1%80%D0%BE%D0%B2%D0%B8',
        guide: {
            section: 'Куплет · учебный круг',
            description: 'Форма F#m → C#m → F#m → E. Загрузи свою запись, выбери этот фрагмент и отметь смены — подсказки будут идти по времени.',
            chords: ['F#m', 'C#m', 'F#m', 'E', 'F#m', 'C#m', 'F#m', 'E'],
            chordSourceLabel: 'Аккорды и разбор песни',
            chordSourceUrl: 'https://akkords.pro/songs/kino/gruppa-krovi/'
        }
    },
    {
        id: 'basta-vypusknoy',
        artist: 'Баста',
        title: 'Выпускной (Медлячок)',
        tuningName: 'Стандартный строй',
        notes: ['E', 'A', 'D', 'G', 'B', 'E'],
        note: 'Стандартный строй явно указан для аранжировки для шестиструнной гитары.',
        sourceLabel: 'Табы и аккорды: аранжировка и строй',
        sourceUrl: 'https://donshar.ru/basta-medlyachok-taby-dlya-gitary/',
        guide: {
            section: 'Припев · учебный круг',
            description: 'Аккордовый круг припева: Am → F → G → Em → F → Dm → E → Am. Загрузи свою запись и отметь каждую смену, чтобы синхронизировать подсказки.',
            chords: ['Am', 'F', 'G', 'Em', 'F', 'Dm', 'E', 'Am'],
            chordSourceLabel: 'Аккорды и учебный разбор',
            chordSourceUrl: 'https://musicaccord.ru/songs/basta-medlyachok/'
        }
    }
];

