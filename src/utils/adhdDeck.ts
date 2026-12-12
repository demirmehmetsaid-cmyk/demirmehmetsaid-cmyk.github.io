export type AdhdCardIconKey = 'calendar' | 'building' | 'car' | 'walk' | 'utensils' | 'star';

export interface AdhdCardAction {
  label: string;
  kind: 'tab' | 'external';
  targetTab?: 'program' | 'ulasim';
  href?: string;
}

export interface AdhdBriefCard {
  id: string;
  stepLabel: string;
  icon: AdhdCardIconKey;
  headline: string;
  highlight: string;
  detail: string;
  actions?: AdhdCardAction[];
}

export const ADHD_BRIEF_CARDS: AdhdBriefCard[] = [
  {
    id: 'tarih-saat',
    stepLabel: 'Ne zaman?',
    icon: 'calendar',
    headline: '19 Aralık 2026 Cumartesi',
    highlight: "09:00'da başlıyor, 18:00'de bitiyor.",
    detail: "09:00 – 09:30 arası kayıt ve sabah kahvaltılık ikramlar açılıyor. İlk açılış konuşması 09:30'da.",
  },
  {
    id: 'konum-salon',
    stepLabel: 'Nerede?',
    icon: 'building',
    headline: 'Kd. Hakim Albay Süleyman TAKKECİ Konferans Salonu',
    highlight: 'İstanbul Nişantaşı Üniversitesi · NeoTech Kampüs',
    detail: 'Maslak 1453 içinde. Navigasyonu tek tıkla başlatıp doğrudan kampüse gelebilirsin.',
    actions: [
      {
        label: 'Google Maps Yol Tarifi',
        kind: 'external',
        href: 'https://www.google.com/maps/search/?api=1&query=Istanbul+Nisantasi+Universitesi+NeoTech+Kampus+Maslak+1453',
      },
    ],
  },
  {
    id: 'arac-otopark',
    stepLabel: 'Araçla geliyorsan',
    icon: 'car',
    headline: "G3 Otoparkı'na park et.",
    highlight: 'Otopark ücretli — çıkmadan önce öde!',
    detail:
      'Otoparkta telefon çekmiyor. Çıkışta beklememek için yukarıdayken online ödeme yap. Giriş videosu Ulaşım sekmesinde.',
    actions: [
      {
        label: 'Otoparkı Online Öde',
        kind: 'external',
        href: 'https://qr.maslak1453gayrimenkul.com/otopark/login.faces',
      },
      {
        label: 'G3 Giriş Videosu',
        kind: 'tab',
        targetTab: 'ulasim',
      },
    ],
  },
  {
    id: 'yaya-ulasim',
    stepLabel: 'Toplu taşıma / Taksi',
    icon: 'walk',
    headline: "Maslak 1453 Çarşı'dan gir.",
    highlight: 'Üniversite girişinden sonra kısa videoyu izle.',
    detail:
      'Maslak 1453 caddesinden kampüs kapısına yürü. Salona kadar adım adım dikey yönlendirme videosu seni direkt götürür.',
    actions: [
      {
        label: 'Çarşı Giriş Videosunu Aç',
        kind: 'tab',
        targetTab: 'ulasim',
      },
    ],
  },
  {
    id: 'yeme-icme',
    stepLabel: 'Yemek & Kahvaltı',
    icon: 'utensils',
    headline: 'Sabah kahvaltılık ikram var.',
    highlight: "Öğlen Maslak 1453 Çarşısı'nda yemek yiyeceğiz.",
    detail:
      "12:30 – 13:30 öğle arasında yürüme mesafesinde açık yerler: McDonald's, Burger King, Maydonoz Döner, Smart Burger, Hungry Birds, Strada Sandwich.",
  },
  {
    id: 'hazirsin',
    stepLabel: 'Hepsi bu kadar!',
    icon: 'star',
    headline: 'Önemli her şeyi öğrendin.',
    highlight: 'İlgini çeken oturumları yıldızla, gerisini dert etme.',
    detail:
      '13 oturumun tamamı Program sekmesinde. Beğendiklerini favoriye alıp tek tıkla takvimine kaydedebilirsin.',
    actions: [
      {
        label: 'Programı Aç',
        kind: 'tab',
        targetTab: 'program',
      },
    ],
  },
];

export function clampDeckIndex(index: number, total: number): number {
  if (total <= 0) return 0;
  if (index < 0) return 0;
  if (index >= total) return total - 1;
  return index;
}

export function getNextDeckIndex(currentIndex: number, total: number): number | null {
  if (total <= 0) return null;
  return currentIndex + 1 < total ? currentIndex + 1 : null;
}

export function getPrevDeckIndex(currentIndex: number): number {
  return currentIndex > 0 ? currentIndex - 1 : 0;
}
