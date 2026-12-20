import { ExternalLink, ShieldAlert, Phone, MessageCircle } from 'lucide-react'
import { BUSINESS } from '../config/business'
import { useLanguage } from '../context/LanguageContext'
import { Reveal, SectionEyebrow } from './MotionPrimitives'
import { GoldDivider } from './BrandMotifs'

/**
 * Daily Gold & Silver Market Reference section.
 * Links transparently to https://www.ibjarates.com/ with NO fabricated prices,
 * percentages, or cached values.
 */
export function RatesSection() {
  const { t, lang } = useLanguage()

  return (
    <section
      id="rates"
      className="relative py-20 sm:py-24 lg:py-28 bg-[#542C24] text-[#FFF7E8] overflow-hidden bg-motif-dark"
    >
      <div
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[720px] h-[300px] bg-[#C6A04A]/12 blur-[110px] rounded-full"
        aria-hidden="true"
      />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-10">
        <Reveal className="border border-[#C6A04A]/50 bg-[#3D1F19]/82 p-7 sm:p-12 lg:p-14 text-center">
          <div className="flex justify-center">
            <SectionEyebrow light>{t.rates.eyebrow}</SectionEyebrow>
          </div>

          <h2 className="mt-4 font-display text-3xl sm:text-5xl font-medium text-[#FFF7E8] leading-[1.15]">
            {t.rates.title}
          </h2>

          <GoldDivider className="my-6" dark />

          <p className="max-w-2xl mx-auto text-sm sm:text-[15px] text-[#FFF7E8]/82 leading-relaxed font-light">
            {t.rates.subtitle}
          </p>

          {/* Separate Gold & Silver external reference cards — zero invented prices */}
          <div className="mt-9 grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto text-left">
            <div className="border border-[#C6A04A]/32 bg-[#542C24]/70 px-6 py-5 flex flex-col justify-between gap-3">
              <div>
                <p className="hi-normal-tracking text-[10.5px] tracking-[0.2em] uppercase text-[#DFC076]">
                  {t.rates.goldCardLabel}
                </p>
                <p className="mt-1.5 font-display text-2xl text-[#FFF7E8]">
                  {t.rates.goldCardValue}
                </p>
                <p className="mt-1 text-xs text-[#FFF7E8]/72 leading-relaxed">
                  {t.rates.goldCardNote}
                </p>
              </div>
              <a
                href={BUSINESS.externalRates.goldUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#DFC076] hover:text-[#FFF7E8] transition-colors"
              >
                <span>{t.rates.goldLinkLabel}</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" />
              </a>
            </div>

            <div className="border border-[#C6A04A]/32 bg-[#542C24]/70 px-6 py-5 flex flex-col justify-between gap-3">
              <div>
                <p className="hi-normal-tracking text-[10.5px] tracking-[0.2em] uppercase text-[#DFC076]">
                  {t.rates.silverCardLabel}
                </p>
                <p className="mt-1.5 font-display text-2xl text-[#FFF7E8]">
                  {t.rates.silverCardValue}
                </p>
                <p className="mt-1 text-xs text-[#FFF7E8]/72 leading-relaxed">
                  {t.rates.silverCardNote}
                </p>
              </div>
              <a
                href={BUSINESS.externalRates.silverUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#DFC076] hover:text-[#FFF7E8] transition-colors"
              >
                <span>{t.rates.silverLinkLabel}</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" />
              </a>
            </div>
          </div>

          {/* Primary External Button */}
          <div className="mt-10 flex flex-col items-center gap-4">
            <a
              href={BUSINESS.externalRates.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`hi-normal-tracking group inline-flex items-center gap-3 px-7 sm:px-9 py-4 bg-[#C6A04A] hover:bg-[#DFC076] text-[#29221D] font-semibold transition-all duration-300 shadow-[0_10px_28px_rgba(0,0,0,0.28)] ${
                lang === 'hi'
                  ? 'text-sm tracking-normal'
                  : 'text-xs tracking-[0.18em] uppercase'
              }`}
            >
              <span>{t.rates.ctaButton}</span>
              <ExternalLink className="w-4 h-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <div className="inline-flex items-center gap-2 text-[11px] text-[#DFC076]/85">
              <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
              <span>{t.rates.opensExternal}</span>
            </div>
          </div>

          <p className="mt-6 max-w-2xl mx-auto text-[11.5px] text-[#FFF7E8]/68 leading-relaxed">
            {t.rates.disclaimer}
          </p>

          {/* Direct equal quote inquiry links */}
          <div className="mt-8 pt-6 border-t border-[#C6A04A]/22 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-5 text-xs">
            <span className="text-[#FFF7E8]/75 text-[11px]">
              {t.rates.confirmLabel}
            </span>
            <div className="flex flex-wrap items-center justify-center gap-4">
              {BUSINESS.owners.map((owner) => (
                <div key={owner.phoneRaw} className="inline-flex items-center gap-2">
                  <a
                    href={owner.telLink}
                    className="inline-flex items-center gap-1.5 text-[#DFC076] hover:text-[#FFF7E8] transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>
                      {owner.name.split(' ')[0]}: {owner.phoneRaw}
                    </span>
                  </a>
                  <a
                    href={owner.whatsappWithMessage(
                      t.common.whatsappPrefill(
                        owner.name.split(' ')[0],
                        t.rates.whatsappTopic
                      )
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#C6A04A] hover:text-[#DFC076]"
                    title={`WhatsApp ${owner.name}`}
                    aria-label={`WhatsApp ${owner.name}`}
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                  </a>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
