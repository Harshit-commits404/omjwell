import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Scale,
  Handshake,
  Sparkles,
  MapPin,
  MessageCircle,
  Phone,
  Clock,
  ExternalLink,
} from 'lucide-react'
import { BUSINESS } from '../config/business'
import { useLanguage } from '../context/LanguageContext'
import { CATEGORY_ITEMS, GALLERY_ITEMS } from '../data/collections'
import {
  Reveal,
  ImageCurtain,
  SectionEyebrow,
} from '../components/MotionPrimitives'
import { HeroSlider } from '../components/HeroSlider'
import { GoldDivider, HeritageArchRule } from '../components/BrandMotifs'
import { RatesSection } from '../components/RatesSection'
import { OwnersSection } from '../components/OwnersSection'
import { ShowroomSection } from '../components/ShowroomSection'

const PILLAR_ICONS = {
  scale: Scale,
  handshake: Handshake,
  sparkles: Sparkles,
  mapPin: MapPin,
}

export function HomePage() {
  const { t, lang } = useLanguage()

  return (
    <div className="bg-[#FFF7E8] text-[#29221D]">
      {/* 1. CINEMATIC BILINGUAL HERO SLIDER */}
      <HeroSlider />

      {/* 1B. SIMPLE & ATTRACTIVE ESSENTIALS STRIP (NUMBERS, HOURS, LOCATION) */}
      <section
        aria-label="Key Contact and Showroom Information"
        className="relative z-20 -mt-14 sm:-mt-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-10"
      >
        <Reveal
          y={20}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 bg-[#FFFCF5] border border-[#C6A04A]/70 shadow-[0_18px_48px_rgba(84,44,36,0.16)] divide-y sm:divide-y-0 sm:divide-x divide-[#C6A04A]/30"
        >
          {/* Equal Co-Owner Cards — Big Clear Numbers + One-Tap Call & WhatsApp */}
          {BUSINESS.owners.map((owner) => (
            <div
              key={owner.phoneRaw}
              className="p-5 sm:p-6 flex flex-col justify-between gap-3.5 hover:bg-[#FFF7E8] transition-colors"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-xl font-semibold text-[#542C24]">
                    {owner.name}
                  </span>
                  <span className="text-[10px] font-medium text-[#B85C24] bg-[#F7ECDA] px-2 py-0.5 border border-[#C6A04A]/35">
                    {t.common.coOwner}
                  </span>
                </div>
                <a
                  href={owner.telLink}
                  className="block mt-1.5 font-body text-[22px] sm:text-[23px] font-semibold tracking-[0.03em] text-[#29221D] hover:text-[#8E242B] transition-colors tabular-nums"
                >
                  {owner.phoneRaw.slice(0, 5)} {owner.phoneRaw.slice(5)}
                </a>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <a
                  href={owner.telLink}
                  className="inline-flex items-center justify-center gap-1.5 py-2 border border-[#542C24] text-[#542C24] hover:bg-[#542C24] hover:text-[#FFF7E8] text-xs font-medium transition-colors"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>{t.common.call}</span>
                </a>
                <a
                  href={owner.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 py-2 bg-[#C6A04A] hover:bg-[#DFC076] text-[#29221D] text-xs font-semibold transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>{t.common.whatsapp}</span>
                </a>
              </div>
            </div>
          ))}

          {/* Opening Hours */}
          <div className="p-5 sm:p-6 flex flex-col justify-between gap-3 sm:border-t lg:border-t-0 border-[#C6A04A]/30">
            <div>
              <div className="flex items-center gap-2 text-[#B85C24]">
                <Clock className="w-4 h-4 shrink-0" />
                <span className="hi-normal-tracking text-[10.5px] font-medium tracking-[0.16em] uppercase">
                  {t.home.quickInfo.hoursTitle}
                </span>
              </div>
              <p className="mt-2 font-body text-[22px] sm:text-[23px] font-semibold text-[#542C24] tabular-nums">
                {t.home.quickInfo.hoursValue}
              </p>
            </div>
            <p className="text-xs text-[#5A4B40] font-medium">
              {t.home.quickInfo.openAllWeek}
            </p>
          </div>

          {/* Showroom Location */}
          <div className="p-5 sm:p-6 flex flex-col justify-between gap-3 sm:border-t lg:border-t-0 border-[#C6A04A]/30">
            <div>
              <div className="flex items-center gap-2 text-[#8E242B]">
                <MapPin className="w-4 h-4 shrink-0" />
                <span className="hi-normal-tracking text-[10.5px] font-medium tracking-[0.16em] uppercase">
                  {t.home.quickInfo.locationTitle}
                </span>
              </div>
              <p className="mt-2 text-[16px] font-semibold text-[#542C24] leading-snug">
                {t.home.quickInfo.locationLine1}
              </p>
              <p className="text-xs text-[#5A4B40]">
                {t.home.quickInfo.locationLine2}
              </p>
            </div>
            <a
              href={BUSINESS.maps.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8E242B] hover:text-[#542C24] transition-colors"
            >
              <span>{t.home.quickInfo.mapsCta}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </Reveal>
      </section>

      {/* 2. BRAND INTRODUCTION */}
      <section className="py-20 sm:py-24 lg:py-28 bg-[#FFF7E8] bg-motif-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <Reveal className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                <div className="p-2.5 border border-[#C6A04A]/60 arch-frame bg-[#FFFCF5]">
                  <div className="arch-frame overflow-hidden aspect-[4/5] bg-[#542C24]">
                    <img
                      src="/images/heritage-arch.jpg"
                      alt="Warm carved Indian sandstone arches bathed in golden sunlight"
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                </div>
                <div className="absolute -bottom-5 right-3 sm:right-6 bg-[#542C24] text-[#FFF7E8] border border-[#C6A04A]/60 px-5 py-3.5 shadow-[0_14px_34px_rgba(41,34,29,0.22)]">
                  <p className="text-xs font-medium text-[#DFC076]">
                    {t.home.intro.badgeTop}
                  </p>
                  <p className="text-[10.5px] text-[#FFF7E8]/85 mt-0.5">
                    {t.home.intro.badgeBottom}
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.12} className="lg:col-span-7 space-y-6">
              <SectionEyebrow>{t.home.intro.eyebrow}</SectionEyebrow>

              <h2 className="font-display text-4xl sm:text-5xl lg:text-[52px] font-medium text-[#542C24] leading-[1.12]">
                {t.home.intro.title}
              </h2>

              <p className="text-sm sm:text-[15.5px] text-[#5A4B40] leading-[1.85] font-light max-w-2xl">
                {t.home.intro.p1}
              </p>

              <p className="text-sm sm:text-[15.5px] text-[#5A4B40] leading-[1.85] font-light max-w-2xl">
                {t.home.intro.p2Prefix}{' '}
                <strong className="font-semibold text-[#542C24]">
                  {BUSINESS.owners[0].name}
                </strong>{' '}
                {t.home.intro.andWord}{' '}
                <strong className="font-semibold text-[#542C24]">
                  {BUSINESS.owners[1].name}
                </strong>{' '}
                {t.home.intro.p2Suffix}
              </p>

              <HeritageArchRule className="w-full max-w-md h-6 pt-2" />

              <div className="pt-2 flex flex-wrap items-center gap-6">
                <Link
                  to="/about"
                  className={`hi-normal-tracking group inline-flex items-center gap-2.5 text-[#8E242B] border-b border-[#C6A04A] pb-1.5 hover:text-[#542C24] font-medium transition-colors ${
                    lang === 'hi'
                      ? 'text-xs tracking-normal'
                      : 'text-xs tracking-[0.18em] uppercase'
                  }`}
                >
                  <span>{t.home.intro.cta}</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
                <span className="text-xs text-[#5A4B40]">
                  {BUSINESS.address.short}
                </span>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. SHOP BY COLLECTION (ALL 9 CATEGORIES) */}
      <section className="py-20 sm:py-24 lg:py-28 bg-[#F7ECDA] border-y border-[#C6A04A]/28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <SectionEyebrow>{t.home.collections.eyebrow}</SectionEyebrow>
              <h2 className="mt-4 font-display text-4xl sm:text-5xl font-medium text-[#542C24] leading-[1.12]">
                {t.home.collections.title}
              </h2>
            </div>
            <div className="max-w-md">
              <p className="text-sm text-[#5A4B40] leading-relaxed font-light">
                {t.home.collections.subtitle}
              </p>
              <Link
                to="/collections"
                className={`hi-normal-tracking mt-3 inline-flex items-center gap-2 text-[#8E242B] hover:text-[#542C24] font-medium transition-colors ${
                  lang === 'hi'
                    ? 'text-xs tracking-normal'
                    : 'text-[11px] tracking-[0.18em] uppercase'
                }`}
              >
                <span>{t.home.collections.viewAll}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </Reveal>

          {/* Clean 3x3 grid for 9 categories on desktop */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {CATEGORY_ITEMS.map((item, idx) => {
              const cat = t.categories[item.id]
              return (
                <Reveal key={item.id} delay={(idx % 3) * 0.08}>
                  <Link
                    to={`/collections#${item.id}`}
                    className="group block h-full bg-[#FFFCF5] border border-[#C6A04A]/40 hover:border-[#8E242B]/60 transition-all duration-500 shadow-[0_10px_28px_rgba(84,44,36,0.05)] hover:shadow-[0_18px_40px_rgba(84,44,36,0.12)]"
                  >
                    <div className="relative overflow-hidden aspect-[4/3] sm:aspect-[3/4] bg-[#29221D]">
                      <img
                        src={item.image}
                        alt={`${cat.name} editorial inspiration`}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#3D1F19]/82 via-[#3D1F19]/10 to-transparent opacity-85 group-hover:opacity-95 transition-opacity" />
                      <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6 flex items-end justify-between gap-3">
                        <div>
                          <h3 className="font-display text-2xl sm:text-[26px] font-medium text-[#FFF7E8] leading-tight">
                            {cat.name}
                          </h3>
                          <p className="mt-1.5 text-xs text-[#FFF7E8]/82 leading-relaxed line-clamp-2 font-light">
                            {cat.shortDesc}
                          </p>
                        </div>
                        <span className="w-9 h-9 shrink-0 rounded-full border border-[#DFC076]/75 bg-[#3D1F19]/60 text-[#DFC076] flex items-center justify-center transition-transform duration-300 group-hover:translate-x-0.5">
                          <ArrowRight className="w-4 h-4" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* 4. FEATURED JEWELLERY GALLERY */}
      <section className="py-20 sm:py-24 lg:py-28 bg-[#FFF7E8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <Reveal className="text-center max-w-2xl mx-auto mb-14">
            <div className="flex justify-center">
              <SectionEyebrow>{t.home.gallery.eyebrow}</SectionEyebrow>
            </div>
            <h2 className="mt-4 font-display text-4xl sm:text-5xl font-medium text-[#542C24]">
              {t.home.gallery.title}
            </h2>
            <GoldDivider className="my-5" />
            <p className="text-xs sm:text-sm text-[#5A4B40] leading-relaxed font-light">
              {t.home.gallery.subtitle}
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-12 md:auto-rows-[255px] gap-4 sm:gap-5">
            {GALLERY_ITEMS.map((item, idx) => {
              const gCopy = t.gallery[idx]
              const catName = t.categories[gCopy.categoryKey].name
              return (
                <Reveal
                  key={item.id}
                  delay={idx * 0.07}
                  className={`${item.span} group relative overflow-hidden bg-[#3D1F19] border border-[#C6A04A]/35`}
                >
                  <div className={`relative w-full h-full ${item.aspect}`}>
                    <img
                      src={item.image}
                      alt={`${gCopy.title} — ${catName}`}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#3D1F19]/88 via-[#3D1F19]/12 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6">
                      <p className="hi-normal-tracking text-[10.5px] tracking-[0.2em] uppercase text-[#DFC076]">
                        {catName}
                      </p>
                      <h3 className="mt-1 font-display text-2xl text-[#FFF7E8]">
                        {gCopy.title}
                      </h3>
                    </div>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* 5. TRADITIONAL BRIDAL JEWELLERY SHOWCASE (SINDOOR RED) */}
      <section className="relative py-20 sm:py-24 lg:py-28 bg-[#8E242B] text-[#FFF7E8] overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0 bg-motif-dark opacity-45"
          aria-hidden="true"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            <div className="lg:col-span-6 space-y-6 order-2 lg:order-1">
              <Reveal>
                <SectionEyebrow light>{t.home.bridal.eyebrow}</SectionEyebrow>
                <h2 className="mt-4 font-display text-4xl sm:text-5xl lg:text-[52px] font-medium leading-[1.1] text-[#FFF7E8]">
                  {t.home.bridal.title}
                </h2>
                <p className="mt-5 text-sm sm:text-[15.5px] text-[#FFF7E8]/88 leading-relaxed font-light max-w-xl">
                  {t.home.bridal.subtitle}
                </p>

                <ul className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-[#DFC076]">
                  {t.home.bridal.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 border-b border-[#C6A04A]/30 pb-2.5"
                    >
                      <span className="w-1.5 h-1.5 rotate-45 bg-[#DFC076] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-9 flex flex-wrap items-center gap-3.5">
                  <Link
                    to="/bridal"
                    className={`hi-normal-tracking group inline-flex items-center gap-3 px-7 py-4 bg-[#FFF7E8] hover:bg-[#DFC076] text-[#542C24] font-semibold transition-colors duration-300 ${
                      lang === 'hi'
                        ? 'text-sm tracking-normal'
                        : 'text-[11.5px] tracking-[0.18em] uppercase'
                    }`}
                  >
                    <span>{t.home.bridal.cta}</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                  {BUSINESS.owners.map((owner) => (
                    <a
                      key={owner.phoneRaw}
                      href={owner.whatsappWithMessage(
                        t.common.whatsappPrefill(
                          owner.name.split(' ')[0],
                          t.home.bridal.whatsappTopic
                        )
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-3.5 border border-[#DFC076]/65 text-[#FFF7E8] hover:bg-[#542C24] text-xs transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5 text-[#DFC076]" />
                      <span>{owner.name.split(' ')[0]}</span>
                    </a>
                  ))}
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-6 order-1 lg:order-2">
              <Reveal delay={0.12} className="relative max-w-lg mx-auto">
                <div className="p-2.5 sm:p-3 border border-[#DFC076]/60 arch-frame-soft bg-[#542C24]/45">
                  <ImageCurtain
                    src="/images/bridal-editorial.jpg"
                    alt="Traditional Indian bridal gold jewellery ensemble on deep maroon silk"
                    className="group arch-frame-soft aspect-[3/4]"
                  />
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 6. GOLD & SILVER MARKET RATES (IBJA) */}
      <RatesSection />

      {/* 7. WHY CHOOSE OM JEWELLERS */}
      <section className="py-20 sm:py-24 lg:py-28 bg-[#FFFCF5] border-b border-[#C6A04A]/28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <Reveal className="text-center max-w-2xl mx-auto mb-14">
            <div className="flex justify-center">
              <SectionEyebrow>{t.home.whyChoose.eyebrow}</SectionEyebrow>
            </div>
            <h2 className="mt-4 font-display text-4xl sm:text-5xl font-medium text-[#542C24]">
              {t.home.whyChoose.title}
            </h2>
            <GoldDivider className="my-5" />
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {t.home.whyChoose.pillars.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[pillar.icon]
              return (
                <Reveal
                  key={pillar.number}
                  delay={idx * 0.08}
                  className="bg-[#FFF7E8] border border-[#C6A04A]/45 p-7 flex flex-col justify-between hover:border-[#8E242B]/55 transition-colors duration-300"
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <span className="w-11 h-11 flex items-center justify-center bg-[#542C24] text-[#DFC076]">
                        <Icon className="w-5 h-5" strokeWidth={1.6} />
                      </span>
                      <span className="font-display text-2xl text-[#B85C24]/75">
                        {pillar.number}
                      </span>
                    </div>
                    <h3 className="font-display text-2xl font-semibold text-[#542C24]">
                      {pillar.title}
                    </h3>
                    <p className="mt-3 text-sm text-[#5A4B40] leading-relaxed font-light">
                      {pillar.description}
                    </p>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* 8. EQUAL CO-OWNERS INTRODUCTION */}
      <OwnersSection />

      {/* 9. SHOWROOM LOCATION & HOURS */}
      <ShowroomSection />
    </div>
  )
}
