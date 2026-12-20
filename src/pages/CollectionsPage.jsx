import { useState } from 'react'
import { MessageCircle, Phone, Sparkles } from 'lucide-react'
import { BUSINESS } from '../config/business'
import { CATEGORY_ITEMS } from '../data/collections'
import { useLanguage } from '../context/LanguageContext'
import { PageHero } from '../components/PageHero'
import { Reveal } from '../components/MotionPrimitives'
import { RatesSection } from '../components/RatesSection'

export function CollectionsPage() {
  const { t, lang } = useLanguage()
  const [activeFilter, setActiveFilter] = useState('all')

  const filtered =
    activeFilter === 'all'
      ? CATEGORY_ITEMS
      : CATEGORY_ITEMS.filter((item) => item.id === activeFilter)

  return (
    <div className="bg-[#FFF7E8] text-[#29221D]">
      <PageHero
        eyebrow={t.pages.collections.heroEyebrow}
        title={t.pages.collections.heroTitle}
        subtitle={t.pages.collections.heroSubtitle}
        image="/images/cat-gold.jpg"
        compact
      />

      {/* Category Filter Bar */}
      <section className="sticky top-[74px] sm:top-[82px] z-20 bg-[#FFFCF5]/97 backdrop-blur-md border-b border-[#C6A04A]/32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-3.5 overflow-x-auto">
          <div className="flex items-center gap-2 min-w-max">
            <button
              type="button"
              onClick={() => setActiveFilter('all')}
              className={`hi-normal-tracking px-4 py-2 font-medium border transition-colors cursor-pointer ${
                lang === 'hi'
                  ? 'text-xs tracking-normal'
                  : 'text-[11px] tracking-[0.14em] uppercase'
              } ${
                activeFilter === 'all'
                  ? 'bg-[#542C24] text-[#FFF7E8] border-[#542C24]'
                  : 'bg-transparent text-[#29221D] border-[#C6A04A]/50 hover:border-[#8E242B]'
              }`}
            >
              {t.pages.collections.allFilter} ({CATEGORY_ITEMS.length})
            </button>
            {CATEGORY_ITEMS.map((item) => {
              const cat = t.categories[item.id]
              const shortLabel =
                lang === 'en' ? cat.name.replace(' Jewellery', '') : cat.name.split(' (')[0]
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveFilter(item.id)}
                  className={`hi-normal-tracking px-3.5 py-2 font-medium border transition-colors cursor-pointer ${
                    lang === 'hi'
                      ? 'text-xs tracking-normal'
                      : 'text-[11px] tracking-[0.12em] uppercase'
                  } ${
                    activeFilter === item.id
                      ? 'bg-[#542C24] text-[#FFF7E8] border-[#542C24]'
                      : 'bg-transparent text-[#29221D] border-[#C6A04A]/50 hover:border-[#8E242B]'
                  }`}
                >
                  {shortLabel}
                </button>
              )
            })}
          </div>
        </div>
      </section>

      {/* Honest editorial disclosure */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-8">
        <div className="flex items-start sm:items-center gap-3 bg-[#F7ECDA] border border-[#C6A04A]/45 px-4 py-3 text-xs text-[#5A4B40]">
          <Sparkles className="w-4 h-4 text-[#B85C24] shrink-0 mt-0.5 sm:mt-0" />
          <p>{t.common.imageryNote}</p>
        </div>
      </div>

      {/* Category Editorial Showcases */}
      <section className="py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-16 lg:space-y-24">
          {filtered.map((item, idx) => {
            const cat = t.categories[item.id]
            const reverse = idx % 2 === 1
            return (
              <Reveal key={item.id} className="scroll-mt-36">
                <article
                  id={item.id}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center border-b border-[#C6A04A]/25 pb-16 lg:pb-20 last:border-b-0 last:pb-0"
                >
                  <div className={`lg:col-span-5 ${reverse ? 'lg:order-2' : ''}`}>
                    <div className="p-2.5 border border-[#C6A04A]/55 bg-[#FFFCF5] shadow-[0_14px_38px_rgba(84,44,36,0.08)]">
                      <div className="aspect-[3/4] overflow-hidden bg-[#29221D]">
                        <img
                          src={item.image}
                          alt={`${cat.name} editorial inspiration`}
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                        />
                      </div>
                    </div>
                  </div>

                  <div
                    className={`lg:col-span-7 space-y-5 ${
                      reverse ? 'lg:order-1' : ''
                    }`}
                  >
                    <h2 className="font-display text-4xl sm:text-5xl font-medium text-[#542C24] leading-[1.12]">
                      {cat.name}
                    </h2>
                    <p className="text-sm sm:text-[15.5px] text-[#5A4B40] leading-[1.85] font-light max-w-2xl">
                      {cat.longDesc}
                    </p>

                    <div className="pt-2">
                      <p className="hi-normal-tracking text-[11px] tracking-[0.2em] uppercase text-[#B85C24] font-medium mb-3">
                        {t.pages.collections.highlightsLabel}
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-w-xl">
                        {cat.highlights.map((h) => (
                          <div
                            key={h}
                            className="flex items-center gap-2.5 text-sm text-[#29221D] border-l-2 border-[#C6A04A] pl-3 py-1.5 bg-[#FFFCF5]"
                          >
                            <span>{h}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-5">
                      <p className="text-xs text-[#5A4B40] mb-3">
                        {t.pages.collections.enquireLabel}
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-xl">
                        {BUSINESS.owners.map((owner) => (
                          <div
                            key={owner.phoneRaw}
                            className="flex items-center justify-between gap-2 bg-[#FFFCF5] border border-[#C6A04A]/45 p-3"
                          >
                            <div>
                              <p className="font-display text-lg text-[#542C24] leading-tight">
                                {owner.name}
                              </p>
                              <p className="text-[11px] text-[#5A4B40]">
                                {owner.phoneRaw}
                              </p>
                            </div>
                            <div className="flex items-center gap-1.5">
                              <a
                                href={owner.telLink}
                                className="p-2 border border-[#542C24]/40 text-[#542C24] hover:bg-[#542C24] hover:text-[#FFF7E8] transition-colors"
                                title={`Call ${owner.name}`}
                                aria-label={`Call ${owner.name}`}
                              >
                                <Phone className="w-3.5 h-3.5" />
                              </a>
                              <a
                                href={owner.whatsappWithMessage(
                                  t.common.whatsappPrefill(
                                    owner.name.split(' ')[0],
                                    cat.name
                                  )
                                )}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-2 bg-[#C6A04A] text-[#29221D] hover:bg-[#DFC076] transition-colors"
                                title={`WhatsApp ${owner.name}`}
                                aria-label={`WhatsApp ${owner.name}`}
                              >
                                <MessageCircle className="w-3.5 h-3.5" />
                              </a>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>
      </section>

      <RatesSection />
    </div>
  )
}
