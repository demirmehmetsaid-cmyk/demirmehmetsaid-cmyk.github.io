import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  Building2,
  Car,
  Check,
  Coffee,
  Copy,
  CreditCard,
  ExternalLink,
  Footprints,
  ImageOff,
  MapPin,
  Maximize2,
  Utensils,
  WifiOff,
  X,
} from 'lucide-react';
import { MEDIA_CONFIG } from '../config/media';
import { EVENT_INFO, FOOD_INFO } from '../data/eventData';
import { SmartVideoPlayer } from './SmartVideoPlayer';

interface TransportViewProps {
  onShowToast: (message: string) => void;
}

type VideoTab = 'g3' | 'carsi';

export function TransportView({ onShowToast }: TransportViewProps) {
  const [mobileVideoTab, setMobileVideoTab] = useState<VideoTab>('g3');
  const [parkingImgError, setParkingImgError] = useState(false);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isLightboxOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsLightboxOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isLightboxOpen]);

  const handleCopyAddress = async () => {
    const text = `${EVENT_INFO.hallName}, ${EVENT_INFO.venueName}, ${EVENT_INFO.fullAddress}`;
    let didCopy = false;

    if (navigator.clipboard && navigator.clipboard.writeText) {
      try {
        await navigator.clipboard.writeText(text);
        didCopy = true;
      } catch {
        // Fallback below when Clipboard API is restricted in an iframe or browser context
      }
    }

    if (!didCopy) {
      try {
        const temp = document.createElement('textarea');
        temp.value = text;
        temp.setAttribute('readonly', '');
        temp.style.position = 'fixed';
        temp.style.top = '-9999px';
        temp.style.opacity = '0';
        document.body.appendChild(temp);
        temp.focus();
        temp.select();
        didCopy = document.execCommand('copy');
        document.body.removeChild(temp);
      } catch {
        didCopy = false;
      }
    }

    if (didCopy) {
      setCopied(true);
      onShowToast('Kampüs ve salon adresi panoya kopyalandı.');
      window.setTimeout(() => setCopied(false), 2200);
    } else {
      onShowToast('Adres kopyalanamadı, lütfen manuel kopyalayın.');
    }
  };

  return (
    <div className="space-y-7 sm:space-y-9">
      {/* Page Intro */}
      <div>
        <p className="text-xs sm:text-sm font-semibold text-[#8F6200] mb-1">
          {EVENT_INFO.hallName} · Maslak 1453
        </p>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0A0A0A] tracking-tight">
          Ulaşım, Otopark & Giriş Videoları
        </h1>
        <p className="text-sm sm:text-base text-zinc-600 mt-1.5 max-w-2xl">
          Kampüse araçla veya yaya olarak rahatça ulaşabilmeniz için adım adım dikey video
          rehberleri, online otopark ödeme bağlantısı ve yeme-içme bilgileri.
        </p>
      </div>

      {/* Prominent G3 Gate Warning + Online Payment Card */}
      <section
        aria-label="Otopark giriş ve ödeme uyarısı"
        className="rounded-2xl bg-[#0A0A0A] text-white p-5 sm:p-6 border border-[#F5B700]/45 space-y-5"
      >
        <div className="flex items-start gap-4">
          <div className="w-11 h-11 rounded-xl bg-[#F5B700] text-[#0A0A0A] flex items-center justify-center shrink-0 mt-0.5">
            <AlertTriangle className="w-5 h-5" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <p className="text-xs font-semibold text-[#F5B700] mb-1">
              Önemli Otopark Giriş Bilgisi
            </p>
            <p className="text-base sm:text-lg font-bold text-white leading-snug">
              Araçla gelen katılımcılarımız için otopark girişi{' '}
              <span className="text-[#F5B700] underline decoration-[#F5B700]/60 underline-offset-4">
                G3 kapısından
              </span>{' '}
              yapılmaktadır.
            </p>
            <p className="text-xs sm:text-sm text-zinc-300 mt-1.5 leading-relaxed">
              Maslak 1453 site girişinde G3 otopark tabelalarını takip ederek kampüs asansörlerine
              en yakın alana park edebilirsiniz.
            </p>
          </div>
        </div>

        {/* No-Signal Warning + Online Parking Payment CTA */}
        <div className="rounded-xl bg-[#161614] border border-[#F5B700]/30 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3 min-w-0">
            <span className="w-9 h-9 rounded-lg bg-[#F5B700]/15 text-[#F5B700] flex items-center justify-center shrink-0 mt-0.5">
              <WifiOff className="w-4 h-4" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="text-sm font-bold text-white leading-snug">
                Otoparkta telefon çekmiyor — çıkmadan önce online ödeyin!
              </p>
              <p className="text-xs text-zinc-300 mt-1 leading-relaxed">
                Otopark ücretlidir. Aracınızın yanına inmeden önce kampüs içinde internet bağlantınız
                varken online ödeme işlemini tamamlamanız önerilir.
              </p>
            </div>
          </div>

          <a
            href={EVENT_INFO.parkingPaymentUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="parking-payment-cta"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[46px] px-4 py-2.5 rounded-xl bg-[#F5B700] hover:bg-[#FFC700] text-[#0A0A0A] text-sm font-bold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5B700]"
          >
            <CreditCard className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Otoparkı Online Öde</span>
            <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* 9:16 Vertical Video Guides Section */}
      <section aria-labelledby="videos-heading" className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <h2 id="videos-heading" className="text-xl font-bold text-[#0A0A0A]">
              Adım Adım Giriş Videoları
            </h2>
            <p className="text-sm text-zinc-600 mt-0.5">
              Dikey (9:16) telefon formatında çekilmiş kampüs yönlendirme rehberleri.
            </p>
          </div>

          {/* Mobile Segmented Switcher */}
          <div
            role="tablist"
            aria-label="Video rehber seçimi"
            className="md:hidden grid grid-cols-2 gap-1 p-1 rounded-xl bg-zinc-200/80"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mobileVideoTab === 'g3'}
              onClick={() => setMobileVideoTab('g3')}
              className={`min-h-[44px] px-3 py-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap ${
                mobileVideoTab === 'g3'
                  ? 'bg-[#0A0A0A] text-[#F5B700] shadow-sm'
                  : 'text-zinc-700 hover:text-[#0A0A0A]'
              }`}
            >
              <Car className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Otoparktan (G3)</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mobileVideoTab === 'carsi'}
              onClick={() => setMobileVideoTab('carsi')}
              className={`min-h-[44px] px-3 py-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap ${
                mobileVideoTab === 'carsi'
                  ? 'bg-[#0A0A0A] text-[#F5B700] shadow-sm'
                  : 'text-zinc-700 hover:text-[#0A0A0A]'
              }`}
            >
              <Footprints className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Çarşıdan (Yaya)</span>
            </button>
          </div>
        </div>

        {/* Desktop: Side-by-side 2 columns | Mobile: Active Tab */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className={mobileVideoTab === 'g3' ? 'block' : 'hidden md:block'}>
            <SmartVideoPlayer
              src={MEDIA_CONFIG.g3ParkingVideo}
              tagLabel="Araçla Gelenler · G3 Kapısı"
              title="Otoparktan (G3) Giriş Videosu"
              description="Aracınızı G3 otoparkına park ettikten sonra etkinlik alanına adım adım ulaşım."
              routeSteps={[
                'Maslak 1453 G3 Otopark kapısından giriş yapın.',
                'NeoTech Kampüs yönlendirme tabelalarını takip edin.',
                `Asansörle ana giriş katına çıkarak ${EVENT_INFO.hallName} yönlendirmelerini izleyin.`,
              ]}
            />
          </div>

          <div className={mobileVideoTab === 'carsi' ? 'block' : 'hidden md:block'}>
            <SmartVideoPlayer
              src={MEDIA_CONFIG.carsiEntranceVideo}
              tagLabel="Yaya / Toplu Taşıma"
              title="Çarşıdan (Yaya) Giriş Videosu"
              description="Maslak 1453 çarşı girişinden yürüyerek kampüse ve salona ulaşım."
              routeSteps={[
                'Maslak 1453 ana çarşı caddesinden içeri ilerleyin.',
                'İstanbul Nişantaşı Üniversitesi NeoTech Kampüs girişini takip edin.',
                `Ana lobideki yönlendirmelerle ${EVENT_INFO.hallName} alanına geçin.`,
              ]}
            />
          </div>
        </div>
      </section>

      {/* Food & Dining Guide Section */}
      <section
        aria-labelledby="dining-heading"
        data-testid="dining-guide-section"
        className="space-y-4"
      >
        <div>
          <p className="text-xs font-semibold text-[#8F6200] mb-0.5">
            Kahvaltı & Öğle Arası
          </p>
          <h2 id="dining-heading" className="text-xl font-bold text-[#0A0A0A]">
            Yeme-İçme Rehberi
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Morning Breakfast Card */}
          <div className="lg:col-span-5 bg-white rounded-2xl border border-zinc-200 p-5 sm:p-6 flex flex-col justify-between gap-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="w-10 h-10 rounded-xl bg-[#F5B700] text-[#0A0A0A] flex items-center justify-center shrink-0">
                  <Coffee className="w-5 h-5" aria-hidden="true" />
                </span>
                <span className="font-mono text-xs font-bold tabular-nums text-[#8F6200]">
                  {FOOD_INFO.breakfastTime}
                </span>
              </div>
              <div>
                <h3 className="text-base sm:text-lg font-bold text-[#0A0A0A]">
                  {FOOD_INFO.breakfastTitle}
                </h3>
                <p className="text-sm text-zinc-600 mt-1.5 leading-relaxed">
                  {FOOD_INFO.breakfastSummary}
                </p>
              </div>
            </div>

            <div className="pt-3 border-t border-zinc-100 text-xs font-medium text-zinc-600">
              Konum: {EVENT_INFO.hallName} giriş / fuaye alanı
            </div>
          </div>

          {/* Lunch Chains Card */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-zinc-200 p-5 sm:p-6 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <span className="w-10 h-10 rounded-xl bg-[#0A0A0A] text-[#F5B700] flex items-center justify-center shrink-0">
                  <Utensils className="w-5 h-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-[#0A0A0A]">
                    {FOOD_INFO.lunchTitle}
                  </h3>
                  <p className="text-sm text-zinc-600 mt-1 leading-relaxed">
                    {FOOD_INFO.lunchSummary}
                  </p>
                </div>
              </div>
              <span className="font-mono text-xs font-bold tabular-nums text-[#8F6200] whitespace-nowrap shrink-0 mt-1">
                {FOOD_INFO.lunchTime}
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 pt-1">
              {FOOD_INFO.nearbyChains.map((place) => (
                <div
                  key={place.name}
                  className="rounded-xl bg-[#F7F7F4] border border-zinc-200 px-3.5 py-3"
                >
                  <p className="text-sm font-bold text-[#0A0A0A] leading-snug">{place.name}</p>
                  <p className="text-xs text-zinc-500 mt-0.5">{place.category}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Parking Fees Screenshot + Address Grid */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Parking Prices Card */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-zinc-200 p-5 sm:p-6 space-y-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold text-[#0A0A0A]">Otopark Ücret Tarifesi</h2>
              <p className="text-sm text-zinc-600 mt-0.5">
                Saatlik ücretleri yakından okumak için görsele dokunarak büyütebilirsiniz.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsLightboxOpen(true)}
            aria-label="Otopark ücret tablosunu tam ekran büyüt"
            className="group relative w-full text-left rounded-xl overflow-hidden border border-zinc-200 bg-zinc-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A]"
          >
            {!parkingImgError ? (
              <div className="relative aspect-[16/10] w-full bg-zinc-100">
                <img
                  src={MEDIA_CONFIG.parkingPricesImage}
                  alt="Maslak 1453 G3 Otopark güncel ücret tarifesi ekran görüntüsü"
                  referrerPolicy="no-referrer"
                  onError={() => setParkingImgError(true)}
                  className="w-full h-full object-contain bg-white"
                />
              </div>
            ) : (
              <div
                data-testid="parking-image-fallback"
                className="aspect-[16/10] w-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-zinc-50 to-zinc-100"
              >
                <div className="w-12 h-12 rounded-xl bg-[#0A0A0A] text-[#F5B700] flex items-center justify-center mb-3">
                  <ImageOff className="w-6 h-6" aria-hidden="true" />
                </div>
                <p className="text-sm font-bold text-[#0A0A0A]">
                  Otopark Ücret Görseli Hazırlanıyor
                </p>
                <p className="text-xs text-zinc-600 mt-1 max-w-sm leading-relaxed">
                  Güncel saatlik tarife görseli eklendiğinde burada tam boyutlu olarak
                  görüntülenecektir.
                </p>
              </div>
            )}

            {/* Clear "Büyütmek için dokunun" Action Bar */}
            <div className="flex items-center justify-between gap-2 px-4 py-3 bg-[#0A0A0A] text-white group-hover:bg-[#F5B700] group-hover:text-[#0A0A0A] text-xs font-semibold transition-colors">
              <span className="inline-flex items-center gap-2">
                <Maximize2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Büyütmek için dokunun</span>
              </span>
              <span className="text-zinc-300 group-hover:text-[#0A0A0A]/80 font-normal">
                Tam ekran önizleme
              </span>
            </div>
          </button>

          {/* Direct Payment Reminder Bar */}
          <div className="rounded-xl bg-[#FEF9E6] border border-[#F5B700]/50 px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="text-xs font-medium text-[#0A0A0A] leading-relaxed">
              <strong className="font-bold">Hatırlatma:</strong> Otopark içinde telefon çekmediği
              için çıkmadan önce ödemenizi buradan yapabilirsiniz.
            </p>
            <a
              href={EVENT_INFO.parkingPaymentUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 min-h-[38px] px-3.5 py-2 rounded-lg bg-[#0A0A0A] hover:bg-zinc-800 text-[#F5B700] text-xs font-bold transition-colors whitespace-nowrap shrink-0"
            >
              <span>Ödeme Sayfası</span>
              <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Address, Conference Hall & Quick Actions Card */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-zinc-200 p-5 sm:p-6 space-y-5">
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <span className="w-10 h-10 rounded-xl bg-[#F5B700] text-[#0A0A0A] flex items-center justify-center shrink-0">
                <Building2 className="w-5 h-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs font-semibold text-[#8F6200]">Konferans Salonu</p>
                <h2 className="text-base font-bold text-[#0A0A0A] mt-0.5 leading-snug">
                  {EVENT_INFO.hallName}
                </h2>
              </div>
            </div>

            <div className="flex items-start gap-3 pt-4 border-t border-zinc-100">
              <span className="w-10 h-10 rounded-xl bg-[#0A0A0A] text-[#F5B700] flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs font-semibold text-zinc-500">Kampüs Adresi</p>
                <p className="text-sm font-bold text-[#0A0A0A] mt-0.5">{EVENT_INFO.venueName}</p>
                <p className="text-sm text-zinc-600 mt-1 leading-relaxed">
                  {EVENT_INFO.fullAddress}
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5 pt-2 border-t border-zinc-100">
            <button
              type="button"
              onClick={handleCopyAddress}
              className="w-full min-h-[46px] px-4 py-2.5 rounded-xl bg-[#0A0A0A] hover:bg-zinc-800 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A]"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-[#F5B700] shrink-0" aria-hidden="true" />
                  <span>Adres Kopyalandı</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Adresi Kopyala</span>
                </>
              )}
            </button>

            <a
              href={EVENT_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full min-h-[46px] px-4 py-2.5 rounded-xl bg-[#F5B700] hover:bg-[#FFC700] text-[#0A0A0A] text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A]"
            >
              <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Google Maps'te Aç</span>
            </a>
          </div>
        </div>
      </section>

      {/* Lightbox Modal for Parking Prices */}
      {isLightboxOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Otopark Ücret Tarifesi Tam Ekran Önizleme"
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setIsLightboxOpen(false)}
        >
          <div
            className="relative w-full max-w-3xl bg-white rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 px-4 sm:px-5 py-3.5 border-b border-zinc-200 bg-[#0A0A0A] text-white">
              <h3 className="text-sm sm:text-base font-bold text-white">
                G3 Otopark Ücret Tarifesi
              </h3>
              <button
                type="button"
                onClick={() => setIsLightboxOpen(false)}
                aria-label="Önizlemeyi kapat"
                className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-lg text-zinc-300 hover:text-[#F5B700] hover:bg-white/10 transition-colors focus-visible:outline-2 focus-visible:outline-[#F5B700]"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="p-4 sm:p-6 bg-zinc-50 max-h-[80vh] overflow-auto flex items-center justify-center">
              {!parkingImgError ? (
                <img
                  src={MEDIA_CONFIG.parkingPricesImage}
                  alt="Maslak 1453 G3 Otopark güncel ücret tarifesi büyük görünüm"
                  referrerPolicy="no-referrer"
                  className="max-w-full max-h-[70vh] object-contain rounded-lg"
                />
              ) : (
                <div className="py-12 px-6 text-center max-w-md">
                  <div className="w-14 h-14 mx-auto rounded-2xl bg-[#0A0A0A] text-[#F5B700] flex items-center justify-center mb-4">
                    <ImageOff className="w-7 h-7" aria-hidden="true" />
                  </div>
                  <p className="text-base font-bold text-[#0A0A0A]">
                    Otopark Ücret Görseli Henüz Yüklenmedi
                  </p>
                  <p className="text-sm text-zinc-600 mt-2 leading-relaxed">
                    Görsel dosyasını eklediğinizde katılımcılar buradan saatlik ücretleri tam
                    ekranda rahatça inceleyebilir.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
