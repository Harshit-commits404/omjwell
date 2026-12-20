import { Phone, MessageCircle } from 'lucide-react'
import { BUSINESS } from '../config/business'
import { useLanguage } from '../context/LanguageContext'
import { Reveal, SectionEyebrow } from './MotionPrimitives'
import { BrandCrest } from './BrandMotifs'

/**
 * Equal showcase of both co-owners: Santosh Soni and Aman Soni.
 * Strictly symmetric card size, typography scale, prominence, and CTAs.
 */
export function OwnersSection({ titleOverride = null }) {
  const { t, lang } = useLanguage()

  return (
    <section className="py-20 sm:py-24 lg:py-28 bg-[#FFF7E8] text-[#29221D] bg-motif-light">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10">
        <Reveal className="text-center max-w-2xl mx-auto mb-14">
          <div className="flex justify-center">
            <SectionEyebrow>{t.owners.eyebrow}</SectionEyebrow>
          </div>
          <h2 className="mt-4 font-display text-3xl sm:text-5xl font-medium text-[#542C24]">
            {titleOverride || t.owners.homeTitle}
          </h2>
          <p className="mt-4 text-sm sm:text-[15px] text-[#5A4B40] leading-relaxed font-light">
            {t.owners.subtitle}
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-10">
          {BUSINESS.owners.map((owner, idx) => {
            const copy = t.owners.cards[owner.id]
            return (
              <Reveal
                key={owner.phoneRaw}
                delay={idx * 0.12}
                className="group relative border border-[#C6A04A]/50 bg-[#FFFCF5] hover:border-[#8E242B]/55 p-8 sm:p-10 transition-colors duration-500 flex flex-col justify-between shadow-[0_14px_36px_rgba(84,44,36,0.06)]"
              >
                <div className="flex items-start justify-between gap-4 pb-6 border-b border-[#C6A04A]/28">
                  <div>
                    <h3 className="font-display text-3xl sm:text-4xl font-semibold text-[#542C24]">
                      {owner.name}
                    </h3>
                    <p className="hi-normal-tracking mt-1.5 text-[11px] font-medium tracking-[0.2em] uppercase text-[#B85C24]">
                      {copy.role} • {BUSINESS.name}
                    </p>
                  </div>
                  <BrandCrest className="w-10 h-10 shrink-0 opacity-85" />
                </div>

                <div className="py-6 space-y-3">
                  <p className="text-xs font-medium text-[#8E242B]">
                    {copy.focus}
                  </p>
                  <p className="text-sm leading-relaxed text-[#5A4B40] font-light">
                    {copy.note}
                  </p>
                  <a
                    href={owner.telLink}
                    className="block pt-2 font-body text-2xl sm:text-[28px] font-semibold tracking-[0.04em] text-[#29221D] hover:text-[#8E242B] transition-colors tabular-nums"
                  >
                    +91 {owner.phoneRaw.slice(0, 5)} {owner.phoneRaw.slice(5)}
                  </a>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <a
                    href={owner.telLink}
                    className={`hi-normal-tracking inline-flex items-center justify-center gap-2 py-3 px-4 border border-[#542C24] text-[#542C24] hover:bg-[#542C24] hover:text-[#FFF7E8] font-medium transition-all duration-300 ${
                      lang === 'hi'
                        ? 'text-xs tracking-normal'
                        : 'text-[11px] tracking-[0.16em] uppercase'
                    }`}
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>{t.common.call}</span>
                  </a>
                  <a
                    href={owner.whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`hi-normal-tracking inline-flex items-center justify-center gap-2 py-3 px-4 bg-[#C6A04A] hover:bg-[#DFC076] text-[#29221D] font-semibold transition-all duration-300 ${
                      lang === 'hi'
                        ? 'text-xs tracking-normal'
                        : 'text-[11px] tracking-[0.16em] uppercase'
                    }`}
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>{t.common.whatsapp}</span>
                  </a>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
