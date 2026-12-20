import { BUSINESS } from '../config/business'
import { useLanguage } from '../context/LanguageContext'
import { PageHero } from '../components/PageHero'
import { Reveal, SectionEyebrow } from '../components/MotionPrimitives'
import { GoldDivider, HeritageArchRule } from '../components/BrandMotifs'
import { OwnersSection } from '../components/OwnersSection'
import { ShowroomSection } from '../components/ShowroomSection'

export function AboutPage() {
  const { t } = useLanguage()
  const page = t.pages.about

  return (
    <div className="bg-[#FFF7E8] text-[#29221D]">
      <PageHero
        eyebrow={page.heroEyebrow}
        title={page.heroTitle}
        subtitle={page.heroSubtitle}
        image="/images/heritage-arch.jpg"
        compact
      />

      <section className="py-20 sm:py-28 bg-[#FFF7E8] bg-motif-light">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <Reveal className="lg:col-span-5">
              <div className="p-2.5 border border-[#C6A04A]/55 arch-frame bg-[#FFFCF5]">
                <div className="arch-frame overflow-hidden aspect-[4/5] bg-[#542C24]">
                  <img
                    src="/images/heritage-arch.jpg"
                    alt="Warm carved Indian sandstone arches in soft afternoon light"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.12} className="lg:col-span-7 space-y-6">
              <SectionEyebrow>{page.approachEyebrow}</SectionEyebrow>
              <h2 className="font-display text-4xl sm:text-5xl font-medium text-[#542C24] leading-[1.12]">
                {page.approachTitle}
              </h2>
              <p className="text-sm sm:text-[15.5px] text-[#5A4B40] leading-[1.85] font-light">
                {page.p1}
              </p>
              <p className="text-sm sm:text-[15.5px] text-[#5A4B40] leading-[1.85] font-light">
                {page.p2}
              </p>

              <HeritageArchRule className="w-full max-w-md h-6 pt-2" />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
                <div className="border-l-2 border-[#C6A04A] pl-4">
                  <p className="hi-normal-tracking text-[11px] tracking-[0.18em] uppercase text-[#B85C24] font-medium">
                    {page.ownershipLabel}
                  </p>
                  <p className="mt-1 font-display text-2xl text-[#542C24]">
                    {BUSINESS.owners[0].name} &amp; {BUSINESS.owners[1].name}
                  </p>
                  <p className="text-xs text-[#5A4B40] mt-0.5">
                    {page.ownershipValue}
                  </p>
                </div>
                <div className="border-l-2 border-[#C6A04A] pl-4">
                  <p className="hi-normal-tracking text-[11px] tracking-[0.18em] uppercase text-[#B85C24] font-medium">
                    {page.ratesLabel}
                  </p>
                  <p className="mt-1 font-display text-2xl text-[#542C24]">
                    {page.ratesValue}
                  </p>
                  <p className="text-xs text-[#5A4B40] mt-0.5">
                    {page.ratesSub}
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Guiding Principles */}
      <section className="py-20 sm:py-24 bg-[#542C24] text-[#FFF7E8] bg-motif-dark">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10">
          <Reveal className="text-center max-w-2xl mx-auto mb-14">
            <div className="flex justify-center">
              <SectionEyebrow light>{page.valuesEyebrow}</SectionEyebrow>
            </div>
            <h2 className="mt-4 font-display text-3xl sm:text-5xl font-medium">
              {page.valuesTitle}
            </h2>
            <GoldDivider className="my-5" dark />
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {page.values.map((val, idx) => (
              <Reveal
                key={val.title}
                delay={idx * 0.1}
                className="border border-[#C6A04A]/38 bg-[#3D1F19]/75 p-8 text-center"
              >
                <span className="font-display text-2xl text-[#DFC076]">
                  0{idx + 1}
                </span>
                <h3 className="mt-3 font-display text-2xl sm:text-3xl text-[#FFF7E8]">
                  {val.title}
                </h3>
                <p className="mt-3 text-sm text-[#FFF7E8]/80 leading-relaxed font-light">
                  {val.desc}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <OwnersSection titleOverride={t.owners.aboutTitle} />
      <ShowroomSection />
    </div>
  )
}
