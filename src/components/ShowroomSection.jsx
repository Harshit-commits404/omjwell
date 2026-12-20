import { MapPin, Clock, ExternalLink, Phone } from 'lucide-react'
import { BUSINESS } from '../config/business'
import { useLanguage } from '../context/LanguageContext'
import { Reveal, SectionEyebrow } from './MotionPrimitives'

export function ShowroomSection() {
  const { t, lang } = useLanguage()

  return (
    <section className="py-20 sm:py-24 lg:py-28 bg-[#F7ECDA] text-[#29221D] border-t border-[#C6A04A]/28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <Reveal className="lg:col-span-5 space-y-6">
            <SectionEyebrow>{t.showroom.eyebrow}</SectionEyebrow>
            <h2 className="font-display text-3xl sm:text-5xl font-medium text-[#542C24] leading-[1.12]">
              {t.showroom.title}
            </h2>
            <p className="text-sm sm:text-[15px] text-[#5A4B40] leading-relaxed font-light">
              {t.showroom.subtitle}
            </p>

            <div className="space-y-5 pt-2">
              <div className="flex items-start gap-4 border-l-2 border-[#C6A04A] pl-4">
                <MapPin className="w-5 h-5 text-[#8E242B] shrink-0 mt-0.5" />
                <div>
                  <p className="hi-normal-tracking text-[11px] tracking-[0.18em] uppercase text-[#B85C24] font-medium">
                    {t.showroom.addressLabel}
                  </p>
                  <p className="mt-1 text-[15px] text-[#29221D] font-semibold">
                    {BUSINESS.name}
                  </p>
                  <p className="text-sm text-[#5A4B40]">
                    {BUSINESS.address.line1}
                  </p>
                  <p className="text-sm text-[#5A4B40]">
                    {BUSINESS.address.line2}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 border-l-2 border-[#C6A04A] pl-4">
                <Clock className="w-5 h-5 text-[#8E242B] shrink-0 mt-0.5" />
                <div>
                  <p className="hi-normal-tracking text-[11px] tracking-[0.18em] uppercase text-[#B85C24] font-medium">
                    {t.showroom.hoursLabel}
                  </p>
                  <p className="mt-1 text-[15px] text-[#29221D] font-semibold">
                    {BUSINESS.hours.display}
                  </p>
                  <p className="text-sm text-[#5A4B40]">
                    {t.showroom.hoursNote}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 border-l-2 border-[#C6A04A] pl-4">
                <Phone className="w-5 h-5 text-[#8E242B] shrink-0 mt-0.5" />
                <div>
                  <p className="hi-normal-tracking text-[11px] tracking-[0.18em] uppercase text-[#B85C24] font-medium">
                    {t.showroom.linesLabel}
                  </p>
                  <div className="mt-1 space-y-1 text-sm text-[#29221D]">
                    {BUSINESS.owners.map((owner) => (
                      <p key={owner.phoneRaw}>
                        <a
                          href={owner.telLink}
                          className="hover:text-[#8E242B] transition-colors font-semibold"
                        >
                          {owner.phoneDisplay}
                        </a>{' '}
                        <span className="text-[#5A4B40]">
                          — {owner.name} ({t.common.coOwner})
                        </span>
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <a
                href={BUSINESS.maps.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`hi-normal-tracking inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#542C24] hover:bg-[#3D1F19] text-[#FFF7E8] font-medium transition-colors duration-300 ${
                  lang === 'hi'
                    ? 'text-xs tracking-normal'
                    : 'text-[11px] tracking-[0.18em] uppercase'
                }`}
              >
                <span>{t.common.openMaps}</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#DFC076]" />
              </a>
            </div>
          </Reveal>

          {/* Verified general area Google Maps embed (no invented coordinates) */}
          <Reveal delay={0.14} className="lg:col-span-7">
            <div className="border border-[#C6A04A]/55 bg-[#FFFCF5] p-2.5 sm:p-3 shadow-[0_18px_42px_rgba(84,44,36,0.1)]">
              <div className="relative w-full aspect-[4/3] sm:aspect-[16/10] bg-[#EFE2CB] overflow-hidden">
                <iframe
                  title={t.showroom.mapTitle}
                  src={BUSINESS.maps.embedUrl}
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="strict-origin-when-cross-origin"
                  className="absolute inset-0 w-full h-full border-0"
                />
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-3 px-1 text-[11px] text-[#5A4B40]">
                <span>
                  {t.showroom.mapCaption} {BUSINESS.address.full}
                </span>
                <a
                  href={BUSINESS.maps.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#8E242B] font-medium hover:text-[#542C24] inline-flex items-center gap-1 shrink-0"
                >
                  <span>{t.common.viewLargerMap}</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
