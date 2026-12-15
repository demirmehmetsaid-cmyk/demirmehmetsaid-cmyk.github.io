export interface SpeakerInfo {
  id: string;
  name: string;
  role: string;
  company: string;
  initials: string;
  accentBg: string;
  accentText: string;
}

export type SessionKind = 'talk' | 'keynote' | 'panel' | 'break' | 'activity';

export interface SessionItem {
  id: string;
  startTime: string; // HH:mm in Istanbul time (GMT+3)
  endTime: string;   // HH:mm in Istanbul time (GMT+3)
  title: string;
  kind: SessionKind;
  kindLabel: string;
  speakers: Array<{
    name: string;
    role: string;
    company: string;
  }>;
}

export interface SponsorItem {
  name: string;
  category: string;
  monogram: string;
}

export interface OrganizerItem {
  name: string;
  role: string;
  company: string;
  initials: string;
}

export interface DiningPlaceItem {
  name: string;
  category: string;
}

export const EVENT_INFO = {
  title: 'SAP Inside Track İstanbul 2026',
  shortTitle: 'SIT İstanbul 2026',
  tagline:
    'Bulut dönüşümünden yapay zekaya — SAP ekosistemindeki gelişmeleri konuşacağımız etkinlikte 19 Aralık 2026 Cumartesi günü bir araya geliyoruz.',
  dateLabel: '19 Aralık 2026, Cumartesi',
  timeLabel: '09:00 – 18:00 (GMT+3)',
  eventDateIso: '2026-12-19',
  startIso: '2026-12-19T09:00:00+03:00',
  endIso: '2026-12-19T18:00:00+03:00',
  hallName: 'Kd. Hakim Albay Süleyman TAKKECİ Konferans Salonu',
  venueName: 'İstanbul Nişantaşı Üniversitesi NeoTech Kampüs',
  venueShort: 'NeoTech Kampüs (Maslak 1453)',
  fullAddress: 'Maslak, 1453 Cd. No:77 D:232, 34398 Sarıyer/İstanbul',
  parkingPaymentUrl: 'https://qr.maslak1453gayrimenkul.com/otopark/login.faces',
  googleMapsUrl:
    'https://www.google.com/maps/place/%C4%B0stanbul+Ni%C5%9Fanta%C5%9F%C4%B1+%C3%9Cniversitesi/@41.1194229,29.0042047,17z/data=!4m10!1m2!2m1!1sIstanbul+Nisantasi+Universitesi+NeoTech+Kampus+Maslak+1453!3m6!1s0x14cab728fc42dd33:0x17d213078fb809f4!8m2!3d41.1194229!4d29.0089683!15sCjpJc3RhbmJ1bCBOaXNhbnRhc2kgVW5pdmVyc2l0ZXNpIE5lb1RlY2ggS2FtcHVzIE1hc2xhayAxNDUzWjwiOmlzdGFuYnVsIG5pc2FudGFzaSB1bml2ZXJzaXRlc2kgbmVvdGVjaCBrYW1wdXMgbWFzbGFrIDE0NTOSAQp1bml2ZXJzaXR5mgEkQ2hkRFNVaE5NRzluUzBWSlEwRm5TVVJDTkZBeWFucFJSUkFC4AEA-gEECAAQOQ!16s%2Fg%2F11b6hpwzvs?entry=ttu&g_ep=EgoyMDI2MTIwOS4wIKXMDSoASAFQAw%3D%3D',
  streetViewExternalUrl: 'https://maps.app.goo.gl/ygY8FfMavMgx9F826',
  kommunityUrl:
    'https://kommunity.com/sap-community-turkey/events/sap-inside-track-istanbul-2026-c6c09a06',
  communityName: 'SAP Community Turkey',
} as const;

export const FOOD_INFO = {
  breakfastTitle: 'Sabah Atıştırmalıkları & Kahvaltılık İkram',
  breakfastTime: '09:00 – 09:30',
  breakfastSummary:
    'Kayıt ve karşılama sırasında etkinlik alanında sabah atıştırmalıkları ve kahvaltılık ikramlar yer alacaktır.',
  lunchTitle: 'Öğle Arası · Maslak 1453 Çarşı Restoranları',
  lunchTime: '12:30 – 13:30',
  lunchSummary:
    'Öğle arasında İstanbul Nişantaşı Üniversitesi NeoTech Kampüs girişine ve Maslak 1453 caddesine yürüme mesafesindeki, Cumartesi öğle arasında açık zincir restoranlarda yemek yiyebilirsiniz.',
  nearbyChains: [
    { name: "McDonald's", category: 'Burger & Fast Food' },
    { name: 'Burger King', category: 'Burger & Fast Food' },
    { name: 'Maydonoz Döner', category: 'Döner' },
    { name: 'Smart Burger', category: 'Burger' },
    { name: 'Hungry Birds', category: 'Tavuk & Fast Casual' },
    { name: 'Strada Sandwich', category: 'Sandviç & Kahve' },
  ] as DiningPlaceItem[],
} as const;

export const SESSIONS: SessionItem[] = [
  {
    id: 'kayit-kahvalti',
    startTime: '09:00',
    endTime: '09:30',
    title: 'Kayıt & Kahvaltı',
    kind: 'break',
    kindLabel: 'Mola / Networking',
    speakers: [],
  },
  {
    id: 'acilis',
    startTime: '09:30',
    endTime: '10:00',
    title: 'Açılış',
    kind: 'keynote',
    kindLabel: 'Açılış',
    speakers: [
      {
        name: 'Hilal Kurt',
        role: 'SAP MM Danışmanı & SAP Champion',
        company: 'DXC',
      },
      {
        name: 'Abdulbasıt Gülşen',
        role: 'SAP Teknoloji Mimarı & SAP Mentor',
        company: 'AG',
      },
      {
        name: 'Mehmet Said Demir',
        role: 'GRC Consultant',
        company: 'NTTDATA Türkiye',
      },
    ],
  },
  {
    id: 'acilis-soylesisi',
    startTime: '10:00',
    endTime: '11:00',
    title: 'Açılış Söyleşisi: Yapay Zeka Çağında Yeni Bir Dünya',
    kind: 'keynote',
    kindLabel: 'Açılış Söyleşisi',
    speakers: [
      {
        name: 'Halil Aksu',
        role: 'Founder & CEO',
        company: 'TRAI & Werg.AI',
      },
      {
        name: 'Uğur Candan',
        role: 'Genel Müdür',
        company: 'SAP Türkiye',
      },
    ],
  },
  {
    id: 'sap-business-ai',
    startTime: '11:00',
    endTime: '12:00',
    title: 'SAP Business AI Platform: Yeni Dünyada Kurumsal Yapay Zeka',
    kind: 'talk',
    kindLabel: 'Oturum',
    speakers: [
      {
        name: 'Abdulbasıt Gülşen',
        role: 'SAP Teknoloji Mimarı & SAP Mentor',
        company: 'AG',
      },
    ],
  },
  {
    id: 'basarili-donusum',
    startTime: '12:00',
    endTime: '12:30',
    title: 'Başarılı Dönüşüm için 3 Altın Kural',
    kind: 'talk',
    kindLabel: 'Oturum',
    speakers: [
      {
        name: 'Ahmet Bilgen',
        role: 'CTO',
        company: 'Werg.AI',
      },
    ],
  },
  {
    id: 'ogle-arasi',
    startTime: '12:30',
    endTime: '13:30',
    title: 'Öğle Arası',
    kind: 'break',
    kindLabel: 'Mola',
    speakers: [],
  },
  {
    id: 'agent-harness',
    startTime: '13:30',
    endTime: '14:30',
    title: 'Agent Harness Engineering',
    kind: 'talk',
    kindLabel: 'Oturum',
    speakers: [
      {
        name: 'Barış Arslan',
        role: 'Chief AI Officer & Kurucu',
        company: 'Agentrof',
      },
    ],
  },
  {
    id: 'sap-is-dunyasi',
    startTime: '14:30',
    endTime: '15:00',
    title: 'Yapay Zeka ile Değişen SAP İş Dünyası',
    kind: 'talk',
    kindLabel: 'Oturum',
    speakers: [
      {
        name: 'Umut Ali Yazıcı',
        role: 'CEO & Kurucu',
        company: 'Sourcap',
      },
    ],
  },
  {
    id: 'sap-lakehouse-bdc',
    startTime: '15:00',
    endTime: '15:30',
    title: 'SAP Lakehouse & SAP BDC: Yeni Nesil Veri Mimarisi',
    kind: 'talk',
    kindLabel: 'Oturum',
    speakers: [
      {
        name: 'Zahid Yener',
        role: 'Analitik Direktörü',
        company: 'NTTDATA Türkiye',
      },
    ],
  },
  {
    id: 'kahve-arasi',
    startTime: '15:30',
    endTime: '16:00',
    title: 'Kahve Arası',
    kind: 'break',
    kindLabel: 'Mola',
    speakers: [],
  },
  {
    id: 'mcp-a2a',
    startTime: '16:00',
    endTime: '16:30',
    title: 'MCP & A2A: Agentic AI Uygulamalarının Temelleri',
    kind: 'talk',
    kindLabel: 'Oturum',
    speakers: [
      {
        name: 'Serkan Özcan',
        role: 'SAP Teknoloji Mimarı',
        company: 'NeKuDoS',
      },
    ],
  },
  {
    id: 'panel-kariyer',
    startTime: '16:30',
    endTime: '17:30',
    title: 'Panel: Yapay Zeka ve Kariyer: Tehdit mi, Fırsat mı?',
    kind: 'panel',
    kindLabel: 'Panel',
    speakers: [
      {
        name: 'Abdulbasıt Gülşen',
        role: 'SAP Teknoloji Mimarı & SAP Mentor',
        company: 'AG',
      },
    ],
  },
  {
    id: 'cekilis-kapanis',
    startTime: '17:30',
    endTime: '18:00',
    title: 'Çekiliş & Kapanış',
    kind: 'activity',
    kindLabel: 'Etkinlik',
    speakers: [],
  },
];

export const SPEAKERS: SpeakerInfo[] = [
  {
    id: 'ugur-candan',
    name: 'Uğur Candan',
    role: 'Genel Müdür',
    company: 'SAP Türkiye',
    initials: 'UC',
    accentBg: 'bg-[#F5B700]',
    accentText: 'text-[#0A0A0A]',
  },
  {
    id: 'halil-aksu',
    name: 'Halil Aksu',
    role: 'Founder & CEO',
    company: 'TRAI & Werg.AI',
    initials: 'HA',
    accentBg: 'bg-[#0A0A0A]',
    accentText: 'text-[#F5B700]',
  },
  {
    id: 'abdulbasit-gulsen',
    name: 'Abdulbasıt Gülşen',
    role: 'SAP Teknoloji Mimarı & SAP Mentor',
    company: 'AG',
    initials: 'AG',
    accentBg: 'bg-[#0A0A0A]',
    accentText: 'text-white',
  },
  {
    id: 'hilal-kurt',
    name: 'Hilal Kurt',
    role: 'SAP MM Danışmanı & SAP Champion',
    company: 'DXC',
    initials: 'HK',
    accentBg: 'bg-[#FEF3C7]',
    accentText: 'text-[#78350F]',
  },
  {
    id: 'mehmet-said-demir',
    name: 'Mehmet Said Demir',
    role: 'GRC Consultant',
    company: 'NTTDATA Türkiye',
    initials: 'MD',
    accentBg: 'bg-zinc-200',
    accentText: 'text-[#0A0A0A]',
  },
  {
    id: 'ahmet-bilgen',
    name: 'Ahmet Bilgen',
    role: 'CTO',
    company: 'Werg.AI',
    initials: 'AB',
    accentBg: 'bg-[#F5B700]',
    accentText: 'text-[#0A0A0A]',
  },
  {
    id: 'baris-arslan',
    name: 'Barış Arslan',
    role: 'Chief AI Officer & Kurucu',
    company: 'Agentrof',
    initials: 'BA',
    accentBg: 'bg-[#0A0A0A]',
    accentText: 'text-[#F5B700]',
  },
  {
    id: 'umut-ali-yazici',
    name: 'Umut Ali Yazıcı',
    role: 'CEO & Kurucu',
    company: 'Sourcap',
    initials: 'UY',
    accentBg: 'bg-[#FEF3C7]',
    accentText: 'text-[#78350F]',
  },
  {
    id: 'zahid-yener',
    name: 'Zahid Yener',
    role: 'Analitik Direktörü',
    company: 'NTTDATA Türkiye',
    initials: 'ZY',
    accentBg: 'bg-[#0A0A0A]',
    accentText: 'text-white',
  },
  {
    id: 'serkan-ozcan',
    name: 'Serkan Özcan',
    role: 'SAP Teknoloji Mimarı',
    company: 'NeKuDoS',
    initials: 'SÖ',
    accentBg: 'bg-zinc-200',
    accentText: 'text-[#0A0A0A]',
  },
];

export const SPONSORS: SponsorItem[] = [
  {
    name: 'İstanbul Nişantaşı Üniversitesi',
    category: 'Ev Sahibi & Mekan Sponsoru',
    monogram: 'İNÜ',
  },
  {
    name: 'Sourcap',
    category: 'Etkinlik Sponsoru',
    monogram: 'SC',
  },
  {
    name: 'SAP Press',
    category: 'Yayın & Kitap Sponsoru',
    monogram: 'SP',
  },
  {
    name: 'Espresso Tutorials',
    category: 'Eğitim & Yayın Sponsoru',
    monogram: 'ET',
  },
  {
    name: 'SAP Community',
    category: 'Topluluk Destekçisi',
    monogram: 'SAP',
  },
];

export const ORGANIZERS: OrganizerItem[] = [
  {
    name: 'Abdulbasıt Gülşen',
    role: 'SAP Teknoloji Mimarı & SAP Mentor',
    company: 'AG',
    initials: 'AG',
  },
  {
    name: 'Hilal Kurt',
    role: 'SAP MM Danışmanı & SAP Champion',
    company: 'DXC',
    initials: 'HK',
  },
  {
    name: 'Mehmet Said Demir',
    role: 'GRC Consultant',
    company: 'NTTDATA Türkiye',
    initials: 'MD',
  },
];
