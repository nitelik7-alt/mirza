export type PageId =
  | 'home'
  | 'squad'
  | 'standings'
  | 'news'
  | 'club'
  | 'fans'
  | 'store'
  | 'history';

export interface Player {
  id: string;
  number: number;
  name: string;
  position: 'Kaleci' | 'Defans' | 'Orta Saha' | 'Forvet';
  roleDetail: string;
  nationality: string;
  matches: number;
  goals: number;
  assists: number;
  minutes: number;
  featuredNote?: string;
}

export interface StandingRow {
  rank: number;
  team: string;
  played: number;
  won: number;
  drawn: number;
  lost: number;
  gf: number;
  ga: number;
  gd: number;
  points: number;
  isUrfa?: boolean;
  note?: string;
}

export interface MatchItem {
  id: string;
  weekLabel: string;
  competition: string;
  date: string;
  time: string;
  homeTeam: string;
  awayTeam: string;
  homeScore?: number;
  awayScore?: number;
  venue: string;
  status: 'completed' | 'upcoming';
  summary?: string;
}

export interface NewsArticle {
  id: string;
  category: 'Kulüp Gündemi' | 'Maç Raporu' | 'Transfer & Kadro' | 'Yönetim' | 'Taraftar';
  date: string;
  readTime: string;
  title: string;
  excerpt: string;
  content: string[];
  image: string;
  featured?: boolean;
}

export interface StoreProduct {
  id: string;
  name: string;
  category: 'Forma' | 'Sweatshirt' | 'Atkı & Aksesuar' | 'Koleksiyon';
  price: number;
  sizes: string[];
  tag: string;
  description: string;
  image?: string;
  variantStyle: 'jersey-home' | 'hoodie-scarf' | 'jersey-away' | 'scarf-forza' | 'cap-urfa' | 'jacket-obsidian';
}

export interface HistoryMilestone {
  year: string;
  title: string;
  era: string;
  description: string;
  detail: string;
}

export const CLUB_IMAGES = {
  heroStadium: '/assets/aistudio/taraftar_urfaspor_7d606b25.jpg',
  matchVictory: '/src/assets/images/news_match_victory_1796905402630.jpg',
  fansForza: '/src/assets/images/fans_forza_guneyliler_1796905403157.jpg',
  heritageUrfa: '/src/assets/images/heritage_urfa_gobeklitepe_1796905403443.jpg',
  storeJersey: '/src/assets/images/store_home_jersey_1796905401356.jpg',
  storeScarfHoodie: '/src/assets/images/store_fan_scarf_hoodie_1796905402384.jpg',
};

export const CLUB_FACTS = {
  fullName: 'Kızılkaya Tarım Şanlıurfaspor Kulübü',
  founded: 1969,
  nickname: 'Ceylanlar',
  colors: 'Sarı — Yeşil',
  league: 'Nesine 2. Lig Beyaz Grup',
  stadium: '11 Nisan Stadyumu',
  capacity: '28.965',
  district: 'Haliliye, Şanlıurfa',
  coach: 'Ahmet Yıldırım',
  season: '2026–2027',
};

export const SQUAD_PLAYERS: Player[] = [
  // Kaleciler
  {
    id: 'ahmet-gunes',
    number: 1,
    name: 'Ahmet Güneş',
    position: 'Kaleci',
    roleDetail: 'Kaleci',
    nationality: 'Türkiye',
    matches: 8,
    goals: 0,
    assists: 0,
    minutes: 720,
  },
  {
    id: 'abdulkadir-sunger',
    number: 20,
    name: 'Abdulkadir Sünger',
    position: 'Kaleci',
    roleDetail: 'Kaleci',
    nationality: 'Türkiye',
    matches: 5,
    goals: 0,
    assists: 0,
    minutes: 450,
  },
  {
    id: 'baran-demir',
    number: 35,
    name: 'Baran Demir',
    position: 'Kaleci',
    roleDetail: 'Genç Kaleci',
    nationality: 'Türkiye',
    matches: 2,
    goals: 0,
    assists: 0,
    minutes: 180,
  },
  {
    id: 'aydin-bag',
    number: 45,
    name: 'Aydın Bağ',
    position: 'Kaleci',
    roleDetail: 'Kaleci',
    nationality: 'Türkiye',
    matches: 15,
    goals: 0,
    assists: 0,
    minutes: 1350,
    featuredNote: 'Ligde 6 maçta kalesini gole kapattı',
  },

  // Defans
  {
    id: 'alper-tursun',
    number: 3,
    name: 'Alper Tursun',
    position: 'Defans',
    roleDetail: 'Sol Bek',
    nationality: 'Türkiye',
    matches: 14,
    goals: 0,
    assists: 3,
    minutes: 1215,
  },
  {
    id: 'muhammed-gonulacar',
    number: 4,
    name: 'Muhammed Gönülaçar',
    position: 'Defans',
    roleDetail: 'Savunma / Ön Libero',
    nationality: 'Türkiye',
    matches: 15,
    goals: 2,
    assists: 2,
    minutes: 1310,
    featuredNote: 'Savunma ve geçiş oyununun lider isimlerinden',
  },
  {
    id: 'hasan-hatipoglu',
    number: 5,
    name: 'Hasan Hatipoğlu',
    position: 'Defans',
    roleDetail: 'Stoper · Kaptan',
    nationality: 'Türkiye',
    matches: 14,
    goals: 2,
    assists: 1,
    minutes: 1260,
    featuredNote: 'Savunma lideri ve duran top tehdidi',
  },
  {
    id: 'sedat-dursun',
    number: 23,
    name: 'Sedat Dursun',
    position: 'Defans',
    roleDetail: 'Defans',
    nationality: 'Türkiye',
    matches: 11,
    goals: 0,
    assists: 1,
    minutes: 870,
  },
  {
    id: 'emin-metehan-atassalar',
    number: 55,
    name: 'Emin Metehan Ataşsalar',
    position: 'Defans',
    roleDetail: 'Defans',
    nationality: 'Türkiye',
    matches: 9,
    goals: 0,
    assists: 1,
    minutes: 690,
  },

  // Orta Saha
  {
    id: 'umut-mert-toy',
    number: 6,
    name: 'Umut Mert Toy',
    position: 'Orta Saha',
    roleDetail: 'Orta Saha',
    nationality: 'Türkiye',
    matches: 12,
    goals: 1,
    assists: 1,
    minutes: 890,
  },
  {
    id: 'oguzhan-dogan',
    number: 7,
    name: 'Oğuzhan Doğan',
    position: 'Orta Saha',
    roleDetail: 'Kanat / Orta Saha',
    nationality: 'Türkiye',
    matches: 15,
    goals: 4,
    assists: 3,
    minutes: 1230,
  },
  {
    id: 'ferhan-evren',
    number: 8,
    name: 'Ferhan Evren',
    position: 'Orta Saha',
    roleDetail: 'Merkez Orta Saha',
    nationality: 'Türkiye',
    matches: 13,
    goals: 1,
    assists: 3,
    minutes: 980,
  },
  {
    id: 'yigitali-bayrak',
    number: 16,
    name: 'Yiğitali Bayrak',
    position: 'Orta Saha',
    roleDetail: 'Merkez Orta Saha',
    nationality: 'Türkiye',
    matches: 11,
    goals: 1,
    assists: 2,
    minutes: 765,
  },
  {
    id: 'ozgur-sert',
    number: 25,
    name: 'Özgür Sert',
    position: 'Orta Saha',
    roleDetail: 'Orta Saha',
    nationality: 'Türkiye',
    matches: 10,
    goals: 1,
    assists: 1,
    minutes: 680,
  },
  {
    id: 'ibrahim-surgulu',
    number: 39,
    name: 'İbrahim Sürgülü',
    position: 'Orta Saha',
    roleDetail: 'Orta Saha',
    nationality: 'Türkiye',
    matches: 13,
    goals: 1,
    assists: 0,
    minutes: 1140,
  },
  {
    id: 'mahmut-kucuk',
    number: 63,
    name: 'Mahmut Küçük',
    position: 'Orta Saha',
    roleDetail: 'Orta Saha',
    nationality: 'Türkiye',
    matches: 8,
    goals: 0,
    assists: 1,
    minutes: 510,
  },
  {
    id: 'cebrail-irturk',
    number: 66,
    name: 'Cebrail İrtürk',
    position: 'Orta Saha',
    roleDetail: 'Orta Saha',
    nationality: 'Türkiye',
    matches: 7,
    goals: 0,
    assists: 1,
    minutes: 420,
  },
  {
    id: 'fatih-mehmet-ekinci',
    number: 70,
    name: 'Fatih Mehmet Ekinci',
    position: 'Orta Saha',
    roleDetail: 'Orta Saha',
    nationality: 'Türkiye',
    matches: 9,
    goals: 0,
    assists: 1,
    minutes: 560,
  },
  {
    id: 'eyup-can-ozel',
    number: 75,
    name: 'Eyüp Can Özel',
    position: 'Orta Saha',
    roleDetail: 'Orta Saha',
    nationality: 'Türkiye',
    matches: 8,
    goals: 1,
    assists: 0,
    minutes: 495,
  },

  // Forvet
  {
    id: 'ibrahim-burak-isik',
    number: 9,
    name: 'İbrahim Burak Işık',
    position: 'Forvet',
    roleDetail: 'Santrfor',
    nationality: 'Türkiye',
    matches: 13,
    goals: 4,
    assists: 2,
    minutes: 920,
  },
  {
    id: 'cekdar-orhan',
    number: 10,
    name: 'Çekdar Orhan',
    position: 'Forvet',
    roleDetail: 'Hücum / On Numara',
    nationality: 'Türkiye',
    matches: 14,
    goals: 4,
    assists: 4,
    minutes: 1085,
  },
  {
    id: 'ali-aydemir',
    number: 11,
    name: 'Ali Aydemir',
    position: 'Forvet',
    roleDetail: 'Sağ Kanat / Forvet',
    nationality: 'Türkiye',
    matches: 14,
    goals: 4,
    assists: 4,
    minutes: 1120,
  },
  {
    id: 'ozcan-aydin',
    number: 14,
    name: 'Özcan Aydın',
    position: 'Forvet',
    roleDetail: 'Kanat / Hücum',
    nationality: 'Türkiye',
    matches: 15,
    goals: 5,
    assists: 6,
    minutes: 1275,
    featuredNote: 'Takımın asist lideri',
  },
  {
    id: 'ahmet-karademir',
    number: 17,
    name: 'Ahmet Karademir',
    position: 'Forvet',
    roleDetail: 'Kanat Forvet',
    nationality: 'Türkiye',
    matches: 11,
    goals: 2,
    assists: 2,
    minutes: 735,
  },
  {
    id: 'tahsin-bulbul',
    number: 19,
    name: 'Tahsin Bülbül',
    position: 'Forvet',
    roleDetail: 'Kanat Forvet',
    nationality: 'Türkiye',
    matches: 12,
    goals: 3,
    assists: 2,
    minutes: 780,
    featuredNote: '68 Aksaray deplasmanında kilidi açan gol',
  },
  {
    id: 'ilker-gunaslan',
    number: 27,
    name: 'İlker Günaslan',
    position: 'Forvet',
    roleDetail: 'Forvet',
    nationality: 'Türkiye',
    matches: 9,
    goals: 1,
    assists: 1,
    minutes: 610,
  },
  {
    id: 'husamettin-yener',
    number: 52,
    name: 'Hüsamettin Yener',
    position: 'Forvet',
    roleDetail: 'Santrfor',
    nationality: 'Türkiye',
    matches: 13,
    goals: 5,
    assists: 1,
    minutes: 910,
    featuredNote: '68 Aksaray deplasmanında penaltı golü',
  },
  {
    id: 'aslan-gok',
    number: 77,
    name: 'Aslan Gök',
    position: 'Forvet',
    roleDetail: 'Kanat / Hücum',
    nationality: 'Türkiye',
    matches: 15,
    goals: 2,
    assists: 4,
    minutes: 1320,
  },
  {
    id: 'sinan-kurumus',
    number: 99,
    name: 'Sinan Kurumuş',
    position: 'Forvet',
    roleDetail: 'Santrfor',
    nationality: 'Türkiye',
    matches: 14,
    goals: 6,
    assists: 2,
    minutes: 1095,
    featuredNote: 'Hücum hattının golcü ismi',
  },
];

// Nesine 2. Lig Beyaz Grup 2026-2027 Puan Durumu (15. Hafta Sonu - Aralık 2026, TFF Verileri)
export const LEAGUE_STANDINGS: StandingRow[] = [
  { rank: 1, team: 'Muş Spor Kulübü', played: 15, won: 12, drawn: 2, lost: 1, gf: 50, ga: 17, gd: 33, points: 38, note: 'Doğrudan 1. Lig' },
  { rank: 2, team: 'Seza Çimento Elazığspor', played: 15, won: 11, drawn: 3, lost: 1, gf: 42, ga: 10, gd: 32, points: 36, note: 'Play-Off' },
  { rank: 3, team: 'Güzide Gebze Spor Kulübü', played: 15, won: 10, drawn: 3, lost: 2, gf: 35, ga: 19, gd: 16, points: 33, note: 'Play-Off' },
  { rank: 4, team: 'Aliağa Futbol A.Ş.', played: 15, won: 10, drawn: 2, lost: 3, gf: 28, ga: 20, gd: 8, points: 32, note: 'Play-Off' },
  { rank: 5, team: 'Kızılkaya Tarım Şanlıurfaspor', played: 15, won: 9, drawn: 4, lost: 2, gf: 34, ga: 17, gd: 17, points: 31, isUrfa: true, note: 'Play-Off Hattı' },
  { rank: 6, team: 'İnegöl Kafkas Spor Kulübü', played: 15, won: 8, drawn: 3, lost: 4, gf: 27, ga: 20, gd: 7, points: 27, note: 'Play-Off' },
  { rank: 7, team: 'Sebat Spor Kulübü', played: 15, won: 7, drawn: 3, lost: 5, gf: 37, ga: 20, gd: 17, points: 24 },
  { rank: 8, team: 'Efor Çay Erbaaspor', played: 15, won: 7, drawn: 3, lost: 5, gf: 28, ga: 20, gd: 8, points: 24 },
  { rank: 9, team: 'Çorlu Spor 1947', played: 15, won: 7, drawn: 3, lost: 5, gf: 27, ga: 24, gd: 3, points: 24 },
  { rank: 10, team: 'Ankaraspor', played: 15, won: 6, drawn: 1, lost: 8, gf: 24, ga: 24, gd: 0, points: 19 },
  { rank: 11, team: 'Menemen Futbol Kulübü', played: 15, won: 5, drawn: 4, lost: 6, gf: 18, ga: 21, gd: -3, points: 19 },
  { rank: 12, team: '68 Aksaray Belediye Spor', played: 15, won: 5, drawn: 3, lost: 7, gf: 25, ga: 26, gd: -1, points: 18 },
  { rank: 13, team: 'Isbaş Isparta 32 Spor Kulübü', played: 15, won: 4, drawn: 4, lost: 7, gf: 22, ga: 30, gd: -8, points: 16 },
  { rank: 14, team: 'Somaspor', played: 15, won: 3, drawn: 4, lost: 8, gf: 17, ga: 29, gd: -12, points: 13 },
  { rank: 15, team: 'GMG Kastamonuspor', played: 15, won: 2, drawn: 2, lost: 11, gf: 12, ga: 49, gd: -37, points: 5 },
  { rank: 16, team: 'Arkent Arnavutköy Bld. SK', played: 15, won: 1, drawn: 1, lost: 13, gf: 11, ga: 36, gd: -25, points: 1, note: 'Düşme Hattı' },
  { rank: 17, team: 'Hatayspor', played: 15, won: 1, drawn: 1, lost: 13, gf: 6, ga: 39, gd: -33, points: -11, note: 'Düşme Hattı' },
  { rank: 18, team: 'Adana Demirspor A.Ş.', played: 15, won: 3, drawn: 2, lost: 10, gf: 21, ga: 43, gd: -22, points: -70, note: 'Düşme Hattı' },
];

export const FIXTURES_AND_RESULTS: MatchItem[] = [
  {
    id: 'm-16',
    weekLabel: '16. Hafta',
    competition: 'Nesine 2. Lig Beyaz Grup',
    date: '13 Aralık 2026 Pazar',
    time: '13:00',
    homeTeam: 'Kızılkaya Tarım Şanlıurfaspor',
    awayTeam: 'İnegöl Kafkas Spor Kulübü',
    venue: '11 Nisan Stadyumu · Şanlıurfa',
    status: 'upcoming',
    summary: 'Play-off hattı ve ilk 3 yarışı için kritik iç saha mücadelesi.',
  },
  {
    id: 'm-17',
    weekLabel: '17. Hafta',
    competition: 'Nesine 2. Lig Beyaz Grup',
    date: '20 Aralık 2026 Pazar',
    time: '13:00',
    homeTeam: 'Muş Spor Kulübü',
    awayTeam: 'Kızılkaya Tarım Şanlıurfaspor',
    venue: 'Muş Şehir Stadı · Muş',
    status: 'upcoming',
    summary: 'İlk yarının kapanış haftasında liderlik yarışını yakından ilgilendiren dev deplasman.',
  },
  {
    id: 'm-15',
    weekLabel: '15. Hafta',
    competition: 'Nesine 2. Lig Beyaz Grup',
    date: '6 Aralık 2026 Pazar',
    time: '13:00',
    homeTeam: '68 Aksaray Belediye Spor',
    awayTeam: 'Kızılkaya Tarım Şanlıurfaspor',
    homeScore: 0,
    awayScore: 2,
    venue: 'Dağılgan Stadı · Aksaray',
    status: 'completed',
    summary: "64' Tahsin Bülbül ve 82' Hüsamettin Yener (Pen.) golleriyle net deplasman galibiyeti.",
  },
  {
    id: 'm-cup',
    weekLabel: 'ZTK',
    competition: 'Ziraat Türkiye Kupası',
    date: '3 Aralık 2026 Perşembe',
    time: '13:30',
    homeTeam: 'Kızılkaya Tarım Şanlıurfaspor',
    awayTeam: 'Ümraniyespor',
    homeScore: 0,
    awayScore: 3,
    venue: '11 Nisan Stadyumu · Şanlıurfa',
    status: 'completed',
    summary: 'Rotasyonlu kadro ile çıkılan kupa mücadelesinin ardından tüm odak lige çevrildi.',
  },
  {
    id: 'm-14',
    weekLabel: '14. Hafta',
    competition: 'Nesine 2. Lig Beyaz Grup',
    date: '29 Kasım 2026 Pazar',
    time: '13:00',
    homeTeam: 'Kızılkaya Tarım Şanlıurfaspor',
    awayTeam: 'Somaspor',
    homeScore: 3,
    awayScore: 2,
    venue: '11 Nisan Stadyumu · Şanlıurfa',
    status: 'completed',
    summary: '11 Nisan tribünlerinin büyük desteğiyle geri dönüş ve 3 puan.',
  },
];

export const CLUB_NEWS: NewsArticle[] = [
  {
    id: 'inegol-kafkas-hazirlik',
    category: 'Kulüp Gündemi',
    date: '10 Aralık 2026',
    readTime: '3 dk okuma',
    title: 'İnegöl Kafkas Maçı Hazırlıkları 11 Nisan Tesislerinde Sürüyor',
    excerpt:
      'Nesine 2. Lig Beyaz Grup 16. haftasında Pazar günü saat 13:00’te sahamızda ağırlayacağımız İnegöl Kafkas Spor Kulübü maçının taktik antrenmanları Teknik Direktör Ahmet Yıldırım yönetiminde tamamlanıyor.',
    content: [
      'Nesine 2. Lig Beyaz Grup’ta 31 puanla zirve takibini sürdüren Kızılkaya Tarım Şanlıurfaspor, 16. hafta mücadelesinde kendi sahasında İnegöl Kafkas Spor Kulübü’nü konuk edecek.',
      '68 Aksaray deplasmanından Tahsin Bülbül ve Hüsamettin Yener’in golleriyle 2-0 galip dönen sarı-yeşilli ekibimizde moraller üst seviyede. Teknik Direktör Ahmet Yıldırım nezaretinde gerçekleştirilen çalışmalarda geçiş oyunları ve duran top organizasyonları üzerinde duruldu.',
      '13 Aralık Pazar günü saat 13:00’te 11 Nisan Stadyumu’nda oynanacak karşılaşma öncesi yönetim kurulu ve taraftar grupları, tüm Şanlıurfalı futbolseverleri tribünleri doldurmaya davet etti.',
    ],
    image: CLUB_IMAGES.heroStadium,
    featured: true,
  },
  {
    id: 'aksaray-deplasman-zaferi',
    category: 'Maç Raporu',
    date: '6 Aralık 2026',
    readTime: '4 dk okuma',
    title: 'Aksaray Deplasmanında Net Skor: Tahsin ve Hüsamettin ile 3 Puan',
    excerpt:
      'Zorlu deplasmanda oyun disiplininden kopmayan Ceylanlar, ikinci yarıda Tahsin Bülbül ve penaltıdan Hüsamettin Yener’in golleriyle sahadan 2-0 galip ayrıldı.',
    content: [
      'Ligin 15. haftasında 68 Aksaray Belediye Spor’a konuk olan Şanlıurfaspor, kontrollü ve sabırlı oyunuyla 90 dakikayı domine etti.',
      'Karşılaşmanın 64. dakikasında gelişen hızlı hücumda Tahsin Bülbül fileleri havalandırarak kilidi açtı. Maçın 82. dakikasında kazanılan penaltıda topun başına geçen Hüsamettin Yener skoru 2-0’a taşıdı.',
      'Bu sonuçla 15 maçta 9 galibiyet, 4 beraberlik ve 31 puana ulaşan sarı-yeşilliler, ligin en az mağlubiyet alan ekiplerinden biri olma unvanını pekiştirdi.',
    ],
    image: CLUB_IMAGES.matchVictory,
  },
  {
    id: 'genel-kurul-sureci',
    category: 'Yönetim',
    date: '4 Aralık 2026',
    readTime: '3 dk okuma',
    title: 'Kulübümüzde Olağanüstü Genel Kurul ve Kurumsal İstikrar Vurgusu',
    excerpt:
      'Aralık ayı başında gerçekleşen başkanlık gelişmelerinin ardından kulüp yönetimi, sportif hedeflerden sapmadan ilk yarı kalan iki maç için tam konsantrasyon çağrısı yaptı.',
    content: [
      'Şanlıurfaspor’da 2026 yılı içinde yapılan genel kurul süreçlerinin ardından Aralık ayı başında Başkan Hasan Avcı’nın görevden ayrıldığını açıklamasıyla kulüp yönetiminde yeni bir yol haritası ele alınıyor.',
      'Kulüp bünyesindeki idari kadro ve futbol şubesi, futbolcuların alacakları ve saha içi organizasyonun aksamaması için görev başında olduklarını belirtti. Önümüzdeki İnegöl Kafkas ve Muş SK karşılaşmalarının sportif hedefler açısından kritik olduğu vurgulandı.',
    ],
    image: CLUB_IMAGES.heritageUrfa,
  },
  {
    id: 'forza-guneyliler-koreografi',
    category: 'Taraftar',
    date: '8 Aralık 2026',
    readTime: '2 dk okuma',
    title: 'Forza Güneyliler’den Pazar Günü İçin Tribün Çağrısı: 11 Nisan Doluyor',
    excerpt:
      'Sarı-yeşilli tribünlerin itici gücü Forza Güneyliler, İnegöl Kafkas karşılaşması öncesinde şehir genelinde atkı ve bayrak organizasyonu başlattı.',
    content: [
      'Şanlıurfa’nın dört bir yanında kenetlenen taraftar grupları, devre arasına girilirken oynanacak son iç saha maçında 11 Nisan Stadyumu’nu sarı-yeşile boyamaya hazırlanıyor.',
      'Forza Güneyliler temsilcileri, maç saatinden 2 saat önce stadyum çevresinde buluşularak takıma moral verileceğini duyurdu.',
    ],
    image: CLUB_IMAGES.fansForza,
  },
  {
    id: 'kadro-istatistik-analizi',
    category: 'Transfer & Kadro',
    date: '2 Aralık 2026',
    readTime: '3 dk okuma',
    title: 'İlk 15 Haftanın Hücum Verisi: 34 Golle Grubun En Üretken Takımlarından',
    excerpt:
      'Ahmet Yıldırım göreve geldikten sonra hücum varyasyonlarını artıran Şanlıurfaspor, 15 haftada bulduğu 34 golle +17 averaja ulaştı.',
    content: [
      'Özcan Aydın’ın oyun kuruculuğu, Sinan Kurumuş ve Hüsamettin Yener’in bitiriciliği, kanatlarda ise Ali Aydemir, Oğuzhan Doğan ve Tahsin Bülbül’ün katkıları Şanlıurfaspor’u ligin en yüksek gol ortalamasına sahip takımlarından biri haline getirdi.',
    ],
    image: CLUB_IMAGES.storeJersey,
  },
];

export const STORE_PRODUCTS: StoreProduct[] = [
  {
    id: 'forma-26-27-cubuklu',
    name: '2026–27 İç Saha Çubuklu Resmi Maç Forması',
    category: 'Forma',
    price: 1690,
    sizes: ['S', 'M', 'L', 'XL', '2XL'],
    tag: 'Yeni Sezon',
    description:
      'Buğday başağı sarısı ve Balıklıgöl zümrüt yeşili çubuklu dokuma. Yaka detayında Göbeklitepe T-dikilitaş geometrisi işlenmiştir.',
    image: CLUB_IMAGES.storeJersey,
    variantStyle: 'jersey-home',
  },
  {
    id: 'sweatshirt-obsidian-1969',
    name: '1969 Siyah Ağır Kumaş Kulüp Sweatshirt & Atkı Seti',
    category: 'Sweatshirt',
    price: 1850,
    sizes: ['S', 'M', 'L', 'XL'],
    tag: 'Sınırlı Seri',
    description:
      '420 gsm %100 pamuk şardonlu mat siyah sweatshirt ve dokuma sarı-yeşil taraftar atkısı bir arada.',
    image: CLUB_IMAGES.storeScarfHoodie,
    variantStyle: 'hoodie-scarf',
  },
  {
    id: 'forma-harran-beyaz',
    name: 'Harran Kalker Taşı Deplasman Forması',
    category: 'Forma',
    price: 1690,
    sizes: ['S', 'M', 'L', 'XL', '2XL'],
    tag: 'Resmi Ürün',
    description:
      'Şanlıurfa kalker taşı beyazı üzerine sarı-yeşil manşet şeritleri ve mikro gözenekli nefes alan maç kumaşı.',
    variantStyle: 'jersey-away',
  },
  {
    id: 'atki-forza-guneyliler',
    name: 'Forza Güneyliler Özel Dokuma Tribün Atkısı',
    category: 'Atkı & Aksesuar',
    price: 390,
    sizes: ['Standart'],
    tag: 'Tribün',
    description:
      'Çift yüzlü jakar dokuma, püsküllü sarı-yeşil kışlık maç atkısı. "1969’dan Sonsuza" nakış işlemeli.',
    variantStyle: 'scarf-forza',
  },
  {
    id: 'ceket-11-nisan',
    name: '11 Nisan Stadyum Antrenman Üstü',
    category: 'Koleksiyon',
    price: 2150,
    sizes: ['M', 'L', 'XL', '2XL'],
    tag: 'Teknik Ekip Serisi',
    description:
      'Rüzgar kesici mat siyah teknik kumaş, sırt kısmında kabartma Şanlıurfaspor arması ve altın fermuar.',
    variantStyle: 'jacket-obsidian',
  },
  {
    id: 'sapka-gobeklitepe',
    name: 'Göbeklitepe Kabartma Armalı Kulüp Şapkası',
    category: 'Atkı & Aksesuar',
    price: 450,
    sizes: ['Standart'],
    tag: 'Lisanslı',
    description:
      'Zümrüt yeşili gabardin kumaş üzerine sarı iplikli 3D nakış arma ve ayarlanabilir metal toka.',
    variantStyle: 'cap-urfa',
  },
];

export const HISTORY_MILESTONES: HistoryMilestone[] = [
  {
    year: '1969',
    era: 'Kuruluş ve İlk Adım',
    title: 'Üç Yerel Çınarın Birleşimiyle Doğan Efsane',
    description:
      'Şanlıurfa’daki yerel kulüpler Kahraman Uyanışspor, Beşiktaş ve 11 Nisanspor’un güçlerini birleştirmesiyle Urfaspor kuruldu. İlk kulüp başkanı dönemin belediye başkanı Mustafa Kılıç oldu.',
    detail:
      'Sarı-yeşil renkler, Harran Ovası’ndaki buğday filizinin yeşili ile sararmaya yüz tutmuş başak renginden esinlenerek Mustafa Dişli tarafından belirlendi.',
  },
  {
    year: '1970–1984',
    era: 'Urfa’dan Şanlıurfa’ya',
    title: 'Profesyonel Liglerde Köklü Mücadele ve "Şanlı" Unvanı',
    description:
      '1969-1970 sezonunda profesyonel liglere adım atan kulüp, kısa sürede Güneydoğu Anadolu futbolunun lokomotifi haline geldi. Şehrin "Şanlı" unvanını almasıyla kulüp Şanlıurfaspor adını aldı.',
    detail:
      'Eski 11 Nisan Şehir Stadyumu, kentin kalbinde binlerce taraftarı ağırlayan unutulmaz karşılaşmalara tanıklık etti.',
  },
  {
    year: '2009–2012',
    era: 'Yeni Mabet ve Şampiyonluk',
    title: '11 Nisan Stadyumu ve TFF 1. Lig’e Yükseliş',
    description:
      'Modern 11 Nisan Stadyumu’nun (GAP Arena) açılmasıyla tesisleşme hamlesi başlatan Şanlıurfaspor, 2011-2012 sezonunda 2. Lig Beyaz Grup’ta şampiyon olarak TFF 1. Lig’e yükseldi.',
    detail:
      '2010 yılında stadyumumuz Türkiye Kupası Finali’ne ev sahipliği yaparak ülke futbol tarihinde önemli bir organizasyona sahne oldu.',
  },
  {
    year: '2023–2024',
    era: 'Tarihi Geri Dönüşler',
    title: 'Play-Off Zaferi ve 1. Lig Heyecanı',
    description:
      '2022-2023 sezonunda Play-Off final zaferiyle yeniden 1. Lig’e yükselen Ceylanlar, 2024 Süper Kupa Finali’ne de ev sahipliği yapan 11 Nisan Stadyumu’nda futbol tutkusunu doruğa çıkardı.',
    detail:
      'Forza Güneyliler ve şehir halkının sarsılmaz desteğiyle kulüp, her zorlu dönemde ayağa kalkmayı başardı.',
  },
  {
    year: '2026–2027',
    era: 'Bugün ve Gelecek Vizyonu',
    title: 'Hedef Yeniden Üst Ligler',
    description:
      'Nesine 2. Lig Beyaz Grup’ta Teknik Direktör Ahmet Yıldırım yönetiminde Play-Off ve şampiyonluk yarışının içinde olan Şanlıurfaspor, kadim Urfa kültürünü modern futbol yönetimiyle buluşturuyor.',
    detail:
      '1969’dan bu yana değişmeyen sarı-yeşil sevda, Balıklıgöl’den Göbeklitepe’ye uzanan 12 bin yıllık mirasın gücüyle geleceğe yürüyor.',
  },
];
