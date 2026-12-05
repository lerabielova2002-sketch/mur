export const members = [
  { name: 'Олександр Хоменко', role: 'Засновник · режисер і актор' },
  { name: 'Віктор Ткаченко', role: 'Тексти, музика, саунд-продакшн' },
  { name: 'Олександр Заїка', role: 'Тексти, музика, вокал' },
  { name: 'Микола Шмундир', role: 'Декламація, PR' },
  { name: 'Марія О’Райлі', role: 'Відеомонтаж' },
  { name: 'Соломія Казолуп', role: 'Дизайн' },
]

const ARTIST_PAGE = 'https://music.apple.com/ua/artist/мур/1629115292'

export const albums = [
  {
    id: 'vol1',
    title: 'МУР (Vol. 1)',
    cover: 'МУР\nVol.1',
    year: 2022,
    date: '15 червня 2022',
    tracks: '8 композицій',
    gradient: 'linear-gradient(140deg, #d2492b 0%, #4a1a10 100%)',
    text: 'Дебютний альбом. З нього все й почалося: перші вісім композицій, у яких молодий колектив заявив про себе.',
    facts: ['Вийшов 15 червня 2022 — за місяць після заснування гурту', 'Вісім композицій'],
    link: ARTIST_PAGE,
    linkLabel: 'Слухати в Apple Music',
  },
  {
    id: 'zakhaliavna',
    title: 'Захалявна книжечка',
    cover: 'Захалявна\nкнижечка',
    year: 2022,
    date: '16 вересня 2022',
    tracks: '12 пісень',
    gradient: 'linear-gradient(140deg, #f5c518 0%, #8a5a00 100%)',
    dark: true,
    text: 'Назва відсилає до «захалявної книжечки» — крихітного записника, який ховали за халяву чобота, щоб зберегти вірші.',
    facts: [
      'Гості: Микола Безкровний, Валерія Громова, Денис Мартинов, Марія О’Райлі, Олександр Заїка',
      'Серед треків: «Блакитна панна», «Панно Інно», «Ave Maria», «Стилет чи стилос», «Аквілон»',
    ],
    link: 'https://open.spotify.com/album/18HjTvIjtY1ZrzJjqtG5VA',
    linkLabel: 'Слухати в Spotify',
  },
  {
    id: 'romantyka',
    title: 'Ти [Романтика]',
    cover: 'Ти\n[Романтика]',
    year: 2024,
    date: 'лютий 2024',
    tracks: '17 композицій',
    gradient: 'linear-gradient(140deg, #8b2e3c 0%, #1d0f18 100%)',
    text: 'Перший в Україні історичний альбом-мюзикл — про митців Розстріляного відродження та трагічні 1920-ті, коли радянська система придушила українське культурне піднесення.',
    facts: [
      'Композиції поєднані єдиним сюжетом; головний герой — Павло Тичина',
      'Співавтори: Сергій Жадан, Олена Кравець, Євгеній Янович, гурти «Хейтспіч» і NAZVA',
      'Мюзикл за альбомом — квітень 2024',
    ],
    link: 'https://www.youtube.com/watch?v=AHxhKPp6xAk',
    linkLabel: 'Слухати на YouTube',
  },
  {
    id: 'pax',
    title: 'Pax Romana',
    cover: 'Pax\nRomana',
    year: 2024,
    date: '2024',
    tracks: 'студійний реліз',
    gradient: 'linear-gradient(140deg, #4a6fa5 0%, #101a2b 100%)',
    text: 'Ще один реліз 2024 року в дискографії гурту.',
    facts: ['Доступний у стрімінгових сервісах — посилання нижче'],
    link: ARTIST_PAGE,
    linkLabel: 'Слухати в Apple Music',
  },
  {
    id: 'rebelia',
    title: 'РЕБЕЛІЯ [1991]',
    cover: 'РЕБЕЛІЯ\n[1991]',
    year: 2025,
    date: '21–24 серпня 2025',
    tracks: '24 треки · 1 год 27 хв',
    gradient: 'linear-gradient(140deg, #f5c518 0%, #2f5fb3 100%)',
    dark: true,
    text: 'Мюзикл і альбом про боротьбу за незалежність, яка привела до 1991 року. Кінематографічне звучання: струнні, духові, хори.',
    facts: [
      'Прем’єра мюзиклу — 21 серпня 2025, Київ',
      'Альбом на YouTube — 24 серпня 2025, у День Незалежності',
      'Голоси: Jerry Heil, GO_A, BRYKULETS, Клава Петрівна (Василь Стус), Монатік (Джордж Буш)',
    ],
    link: 'https://open.spotify.com/album/7ut7i8c8Eo8Wr4f4NGzpIv',
    linkLabel: 'Слухати в Spotify',
  },
]

export const tourStats = [
  { value: '24', label: 'міста України' },
  { value: '30 000', label: 'глядачів' },
  { value: '23 млн ₴', label: 'зібрано на концертах' },
  { value: '3 млн+ ₴', label: 'спрямовано на дрони для ЗСУ' },
]

export const prize = {
  name: 'Освітня премія імені Павла Тичини',
  since: 'вересень 2024',
  categories: ['Наука', 'Музика', 'Література', 'Історія', 'Візуальне мистецтво'],
}

export const videoTopics = ['Щедрик', 'Павло Тичина', 'Іван Багряний', 'Василь Стус', 'Василь Симоненко']

export const listenLinks = [
  { label: 'Apple Music', href: ARTIST_PAGE },
  { label: 'Deezer', href: 'https://www.deezer.com/us/artist/186529587' },
  { label: 'YouTube', href: 'https://www.youtube.com/watch?v=hBIgw6-WVCI' },
]
