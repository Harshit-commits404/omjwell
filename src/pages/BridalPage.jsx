import { MessageCircle, Phone, Sparkles } from 'lucide-react'
import { BUSINESS } from '../config/business'
import { BRIDAL_CHAPTER_IMAGES } from '../data/collections'
import { useLanguage } from '../context/LanguageContext'
import { PageHero } from '../components/PageHero'
import { Reveal, SectionEyebrow, ImageCurtain } from '../components/MotionPrimitives'
import { GoldDivider } from '../components/BrandMotifs'
import { RatesSection } from '../components/RatesSection'

export function BridalPage() {
  const { t, lang } = useLanguage()
  const page = t.pages.bridal

  return (
    <div className="bg-[#FFF7E8] text-[#29221D]">
      <PageHero
        eyebrow={page.heroEyebrow}
        title={page.heroTitle}
        subtitle={page.heroSubtitle}
        image="/images/bridal-editorial.jpg"
      />

      {/* Bridal Intro Strip */}
      <section className="py-16 sm:py-20 bg-[#8E242B] text-[#FFF7E8] border-b border-[#C6A04A]/35">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-10 text-center">
          <Reveal>
            <h2 className="font-display text-3xl sm:text-5xl font-medium leading-[1.15]">
              {page.introTitle}
            </h2>
            <GoldDivider className="my-6" dark />
            <p className="text-sm sm:text-[15.5px] text-[#FFF7E8]/88 leading-[1.85] font-light">
              {page.introText}
            </p>
            <p className="mt-5 inline-flex items-center gap-2 text-[11px] text-[#DFC076]">
              <Sparkles className="w-3.5 h-3.5 shrink-0" />
              <span>{t.common.imageryNote}</span>
            </p>
          </Reveal>
        </div>
      </section>

      {/* Three Bridal Chapters */}
      <section className="py-20 sm:py-28 bg-[#FFF7E8] bg-motif-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-20 lg:space-y-28">
          {page.chapters.map((chapter, idx) => {
            const reverse = idx % 2 === 1
            return (
              <div
                key={chapter.step}
                className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center"
              >
                <Reveal className={`lg:col-span-5 ${reverse ? 'lg:order-2' : ''}`}>
                  <div className="relative p-2.5 sm:p-3 border border-[#C6A04A]/55 arch-frame-soft bg-[#FFFCF5] shadow-[0_18px_42px_rgba(84,44,36,0.08)]">
                    <ImageCurtain
                      src={BRIDAL_CHAPTER_IMAGES[idx]}
                      alt={`${chapter.title} editorial inspiration`}
                      className="group arch-frame-soft aspect-[3/4]"
                    />
                  </div>
                </Reveal>

                <Reveal
                  delay={0.12}
                  className={`lg:col-span-7 space-y-5 ${
                    reverse ? 'lg:order-1' : ''
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="font-display text-4xl text-[#B85C24]">
                      {chapter.step}
                    </span>
                    <span className="h-[1px] w-10 bg-[#C6A04A]/70" />
                    <span className="hi-normal-tracking text-xs uppercase tracking-[0.18em] text-[#8E242B] font-medium">
                      {page.chaptersEyebrow}
                    </span>
                  </div>

                  <h3 className="font-display text-4xl sm:text-5xl font-medium text-[#542C24] leading-[1.12]">
                    {chapter.title}
                  </h3>

                  <p className="text-sm sm:text-[15.5px] text-[#5A4B40] leading-[1.85] font-light max-w-2xl">
                    {chapter.description}
                  </p>

                  <div className="pt-3 grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-2xl">
                    {chapter.items.map((item) => (
                      <div
                        key={item}
                        className="bg-[#FFFCF5] border border-[#C6A04A]/45 px-4 py-3 text-xs font-medium text-[#542C24]"
                      >
                        {item}
                      </div>
                    ))}
                  </div>
                </Reveal>
              </div>
            )
          })}
        </div>
      </section>

      {/* Appointment Section — Equal Co-Owners */}
      <section className="py-20 sm:py-24 bg-[#F7ECDA] border-y border-[#C6A04A]/28">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-10">
          <Reveal className="text-center max-w-2xl mx-auto mb-12">
            <div className="flex justify-center">
              <SectionEyebrow>{page.appointmentEyebrow}</SectionEyebrow>
            </div>
            <h2 className="mt-4 font-display text-3xl sm:text-5xl font-medium text-[#542C24]">
              {page.appointmentTitle}
            </h2>
            <p className="mt-4 text-sm text-[#5A4B40] leading-relaxed font-light">
              {page.appointmentSubtitle}
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {BUSINESS.owners.map((owner, idx) => (
              <Reveal
                key={owner.phoneRaw}
                delay={idx * 0.1}
                className="bg-[#FFFCF5] border border-[#C6A04A]/50 p-7 text-center space-y-4"
              >
                <div>
                  <h3 className="font-display text-3xl font-semibold text-[#542C24]">
                    {owner.name}
                  </h3>
                  <p className="text-xs text-[#B85C24] mt-1">
                    {t.owners.cards[owner.id].role} • {owner.phoneDisplay}
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-3 pt-2">
                  <a
                    href={owner.telLink}
                    className={`hi-normal-tracking inline-flex items-center justify-center gap-2 py-3 border border-[#542C24] text-[#542C24] hover:bg-[#542C24] hover:text-[#FFF7E8] font-medium transition-colors ${
                      lang === 'hi'
                        ? 'text-xs tracking-normal'
                        : 'text-[11px] tracking-[0.14em] uppercase'
                    }`}
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>{t.common.call}</span>
                  </a>
                  <a
                    href={owner.whatsappWithMessage(
                      t.common.whatsappPrefill(
                        owner.name.split(' ')[0],
                        page.whatsappTopic
                      )
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`hi-normal-tracking inline-flex items-center justify-center gap-2 py-3 bg-[#C6A04A] hover:bg-[#DFC076] text-[#29221D] font-semibold transition-colors ${
                      lang === 'hi'
                        ? 'text-xs tracking-normal'
                        : 'text-[11px] tracking-[0.14em] uppercase'
                    }`}
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>{t.common.whatsapp}</span>
                  </a>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <RatesSection />
    </div>
  )
}
