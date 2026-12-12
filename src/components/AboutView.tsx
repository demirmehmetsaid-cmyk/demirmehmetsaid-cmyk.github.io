import { Award, ExternalLink, Users } from 'lucide-react';
import { EVENT_INFO, ORGANIZERS, SPEAKERS, SPONSORS } from '../data/eventData';

export function AboutView() {
  return (
    <div className="space-y-9 sm:space-y-11">
      {/* Header */}
      <div>
        <p className="text-xs sm:text-sm font-semibold text-[#8F6200] mb-1">
          {EVENT_INFO.communityName} · {EVENT_INFO.hallName}
        </p>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0A0A0A] tracking-tight">
          Konuşmacılar, Sponsorlar & Organizasyon
        </h1>
        <p className="text-sm sm:text-base text-zinc-600 mt-1.5 max-w-2xl">
          SAP Inside Track İstanbul 2026 sahnesinde yer alacak uzman konuşmacılar, değerli
          destekçilerimiz ve topluluk organizasyon ekibi.
        </p>
      </div>

      {/* Speakers Grid */}
      <section aria-labelledby="speakers-heading">
        <div className="flex items-baseline justify-between gap-4 mb-4">
          <h2 id="speakers-heading" className="text-xl font-bold text-[#0A0A0A]">
            Konuşmacılar
          </h2>
          <span className="text-xs sm:text-sm text-zinc-500 tabular-nums">
            {SPEAKERS.length} konuşmacı
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {SPEAKERS.map((speaker) => (
            <article
              key={speaker.id}
              className="bg-white rounded-2xl border border-zinc-200 p-5 flex items-start gap-4"
            >
              <div
                aria-hidden="true"
                className={`w-12 h-12 rounded-2xl ${speaker.accentBg} ${speaker.accentText} flex items-center justify-center font-bold text-sm tracking-wide shrink-0`}
              >
                {speaker.initials}
              </div>
              <div className="min-w-0">
                <h3 className="text-base font-bold text-[#0A0A0A] leading-snug">
                  {speaker.name}
                </h3>
                <p className="text-sm text-zinc-600 mt-0.5 leading-snug">{speaker.role}</p>
                <p className="text-xs font-semibold text-[#8F6200] mt-1.5">{speaker.company}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Sponsors Section */}
      <section aria-labelledby="sponsors-heading">
        <div className="flex items-center gap-2 mb-4">
          <Award className="w-5 h-5 text-[#8F6200]" aria-hidden="true" />
          <h2 id="sponsors-heading" className="text-xl font-bold text-[#0A0A0A]">
            Sponsorlar & Destekçiler
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {SPONSORS.map((sponsor) => (
            <div
              key={sponsor.name}
              className="bg-white rounded-2xl border border-zinc-200 p-5 flex items-center gap-4"
            >
              <div
                aria-hidden="true"
                className="w-12 h-12 rounded-xl bg-[#0A0A0A] text-[#F5B700] flex items-center justify-center font-mono text-xs font-bold shrink-0"
              >
                {sponsor.monogram}
              </div>
              <div className="min-w-0">
                <h3 className="text-base font-bold text-[#0A0A0A] leading-snug">
                  {sponsor.name}
                </h3>
                <p className="text-xs text-zinc-500 mt-0.5">{sponsor.category}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Organization Team */}
      <section aria-labelledby="organizers-heading">
        <div className="flex items-center gap-2 mb-1">
          <Users className="w-5 h-5 text-[#8F6200]" aria-hidden="true" />
          <h2 id="organizers-heading" className="text-xl font-bold text-[#0A0A0A]">
            Organizasyon Ekibi
          </h2>
        </div>
        <p className="text-sm text-zinc-600 mb-4">
          {EVENT_INFO.communityName} gönüllü organizasyon komitesi
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {ORGANIZERS.map((organizer) => (
            <div
              key={organizer.name}
              className="bg-white rounded-2xl border border-zinc-200 p-5 flex items-center gap-4"
            >
              <div
                aria-hidden="true"
                className="w-11 h-11 rounded-xl bg-[#F5B700] text-[#0A0A0A] flex items-center justify-center text-sm font-extrabold shrink-0"
              >
                {organizer.initials}
              </div>
              <div className="min-w-0">
                <h3 className="text-base font-bold text-[#0A0A0A]">{organizer.name}</h3>
                <p className="text-xs text-zinc-600 mt-0.5 leading-snug">
                  {organizer.role} · {organizer.company}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Official Kommunity Event CTA */}
      <section className="rounded-3xl bg-[#0A0A0A] text-white p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5 border border-zinc-800">
        <div>
          <p className="text-xs font-semibold text-[#F5B700] mb-1">Resmi Etkinlik Sayfası</p>
          <h2 className="text-xl sm:text-2xl font-bold text-white">
            Kommunity Üzerinden Kayıt & Duyurular
          </h2>
          <p className="text-sm text-zinc-300 mt-1.5 max-w-xl leading-relaxed">
            SAP Inside Track İstanbul 2026 kayıt durumu, güncel duyurular ve topluluk paylaşımları
            için resmi Kommunity sayfamızı ziyaret edin.
          </p>
        </div>

        <a
          href={EVENT_INFO.kommunityUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-xl bg-[#F5B700] hover:bg-[#FFC700] text-[#0A0A0A] text-sm font-bold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5B700]"
        >
          <span>Kommunity Sayfasını Aç</span>
          <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
        </a>
      </section>
    </div>
  );
}
