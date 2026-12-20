import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
} from 'lucide-react'
import { BUSINESS } from '../config/business'
import { useLanguage } from '../context/LanguageContext'
import { BrandCrest } from './BrandMotifs'
import { LUXURY_EASE } from './MotionPrimitives'

const SLIDE_INTERVAL = 4000

const SLIDE_CONFIG = [
  {
    key: 'brand',
    image: '/images/hero-heritage.jpg',
    imageAlt:
      'Traditional Indian gold, Kundan, and temple-inspired bridal necklace set on deep royal maroon velvet',
    objectPos: 'object-center',
    primaryTo: '/collections',
    secondaryTo: '/bridal',
    isBrandHero: true,
  },
  {
    key: 'bridal',
    image: '/images/bridal-editorial.jpg',
    imageAlt:
      'Traditional Indian bridal layered gold necklace, choker, maang tikka, nath, and jhumkas on maroon silk',
    objectPos: 'object-center',
    primaryTo: '/bridal',
    secondaryTo: '/contact',
    isBrandHero: false,
  },
  {
    key: 'temple',
    image: '/images/cat-temple.jpg',
    imageAlt:
      'Antique sculpted Indian Temple Jewellery kasu mala necklace and bell jhumkas on royal maroon silk',
    objectPos: 'object-center',
    primaryTo: '/collections#temple',
    secondaryTo: '/collections',
    isBrandHero: false,
  },
  {
    key: 'gold',
    image: '/images/cat-gold.jpg',
    imageAlt:
      'Handcrafted Indian yellow gold necklaces, carved bangles, and pendants on warm ivory silk',
    objectPos: 'object-center',
    primaryTo: '/collections#gold',
    secondaryTo: '/collections',
    isBrandHero: false,
  },
]

export function HeroSlider() {
  const { t, lang } = useLanguage()
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const touchStartX = useRef(null)

  const total = SLIDE_CONFIG.length

  const goNext = useCallback(() => {
    setIndex((prev) => (prev + 1) % total)
  }, [total])

  const goPrev = useCallback(() => {
    setIndex((prev) => (prev - 1 + total) % total)
  }, [total])

  useEffect(() => {
    if (paused) return undefined
    const timer = window.setTimeout(goNext, SLIDE_INTERVAL)
    return () => window.clearTimeout(timer)
  }, [paused, goNext, index])

  const handlePointerEnter = (e) => {
    if (e.pointerType === 'mouse') setPaused(true)
  }

  const handlePointerLeave = (e) => {
    if (e.pointerType === 'mouse') setPaused(false)
  }

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX
  }

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return
    const delta = e.changedTouches[0].clientX - touchStartX.current
    if (delta > 48) goPrev()
    else if (delta < -48) goNext()
    touchStartX.current = null
  }

  const activeConfig = SLIDE_CONFIG[index]
  const activeCopy = t.home.heroSlides[activeConfig.key]

  return (
    <section
      className="relative min-h-[82vh] lg:min-h-[86vh] flex items-center overflow-hidden bg-[#3D1F19] text-[#FFF7E8]"
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      aria-roledescription="carousel"
      aria-label="OM JEWELLERS featured hero showcase"
    >
      {/* Crossfading background slides with subtle Ken Burns scale */}
      <AnimatePresence mode="sync" initial={false}>
        <motion.div
          key={activeConfig.key}
          initial={{ opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.1, ease: LUXURY_EASE }}
          className="absolute inset-0"
        >
          <img
            src={activeConfig.image}
            alt={activeConfig.imageAlt}
            className={`w-full h-full object-cover ${activeConfig.objectPos}`}
            loading={index === 0 ? 'eager' : 'lazy'}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#3D1F19]/94 via-[#542C24]/72 to-[#3D1F19]/24" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#3D1F19]/88 via-transparent to-[#3D1F19]/30" />
        </motion.div>
      </AnimatePresence>

      {/* Hairline inner luxury frame */}
      <div
        className="pointer-events-none absolute inset-4 sm:inset-7 border border-[#C6A04A]/28 hidden sm:block z-[2]"
        aria-hidden="true"
      />

      {/* Active slide foreground content */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 lg:px-14 pt-14 pb-32 sm:pt-20 sm:pb-36">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${activeConfig.key}-${lang}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.65, ease: LUXURY_EASE }}
            className="max-w-3xl"
          >
            {/* Eyebrow row */}
            <div className="flex items-center gap-3.5">
              <BrandCrest className="w-10 h-10 sm:w-12 sm:h-12 shrink-0" />
              <div className="flex flex-col">
                <span className="hi-normal-tracking text-[11px] font-medium tracking-[0.26em] uppercase text-[#DFC076]">
                  {activeCopy.eyebrow}
                </span>
                <span className="text-xs sm:text-[13px] text-[#FFF7E8]/85 mt-0.5">
                  {activeCopy.tagline}
                </span>
              </div>
            </div>

            {/* Grand Headline */}
            {activeConfig.isBrandHero ? (
              <h1
                className="mt-6 font-display font-semibold uppercase text-[#FFF7E8] text-[48px] leading-[0.98] sm:text-[74px] lg:text-[94px] xl:text-[108px] tracking-[0.06em]"
                style={{ fontFamily: '"Cormorant Garamond", Georgia, serif' }}
              >
                OM
                <br className="sm:hidden" />{' '}
                <span className="text-[#DFC076]">JEWELLERS</span>
              </h1>
            ) : (
              <div className="mt-5">
                <p
                  className="text-xs sm:text-sm font-semibold tracking-[0.28em] uppercase text-[#C6A04A] mb-2"
                  style={{ fontFamily: '"Cormorant Garamond", Georgia, serif' }}
                >
                  {BUSINESS.name}
                </p>
                <h1 className="font-display font-medium text-[#FFF7E8] text-[42px] leading-[1.08] sm:text-[64px] lg:text-[78px]">
                  {activeCopy.titleLine1}{' '}
                  <span className="italic font-normal text-[#DFC076]">
                    {activeCopy.titleLine2}
                  </span>
                </h1>
              </div>
            )}

            {/* Equal co-owners name band on Slide 1 */}
            {activeConfig.isBrandHero && (
              <div className="mt-5 inline-flex flex-wrap items-center gap-x-3 gap-y-1 border-y border-[#C6A04A]/45 py-2 pr-4">
                <span
                  className="h-[6px] w-[6px] rotate-45 bg-[#C6A04A]"
                  aria-hidden="true"
                />
                <span className="font-display text-lg sm:text-xl tracking-[0.06em] text-[#FFF7E8]">
                  {BUSINESS.owners[0].name}
                </span>
                <span className="text-[#C6A04A]">•</span>
                <span className="font-display text-lg sm:text-xl tracking-[0.06em] text-[#FFF7E8]">
                  {BUSINESS.owners[1].name}
                </span>
              </div>
            )}

            <p className="mt-5 max-w-xl text-sm sm:text-[16px] text-[#FFF7E8]/88 leading-relaxed font-light">
              {activeCopy.subtitle}
            </p>

            {/* CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                to={activeConfig.primaryTo}
                className={`hi-normal-tracking group inline-flex items-center gap-2.5 px-7 py-4 bg-[#C6A04A] hover:bg-[#DFC076] text-[#29221D] font-semibold transition-all duration-300 ${
                  lang === 'hi'
                    ? 'text-sm tracking-normal'
                    : 'text-[11.5px] tracking-[0.18em] uppercase'
                }`}
              >
                <span>{activeCopy.ctaPrimary}</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <Link
                to={activeConfig.secondaryTo}
                className={`hi-normal-tracking inline-flex items-center gap-2 px-6 py-4 border border-[#FFF7E8]/65 hover:border-[#DFC076] text-[#FFF7E8] hover:text-[#DFC076] font-medium transition-all duration-300 bg-[#3D1F19]/35 ${
                  lang === 'hi'
                    ? 'text-sm tracking-normal'
                    : 'text-[11.5px] tracking-[0.18em] uppercase'
                }`}
              >
                <span>{activeCopy.ctaSecondary}</span>
              </Link>
              <a
                href={BUSINESS.externalRates.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-3 text-[#DFC076] hover:text-[#FFF7E8] text-xs underline underline-offset-4 decoration-[#C6A04A]/60 transition-colors"
              >
                <span>{t.home.hero.ratesCta}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Slide controls positioned gracefully above the overlapping essentials strip */}
      <div className="absolute bottom-20 sm:bottom-22 left-0 right-0 z-20 max-w-7xl mx-auto px-5 sm:px-8 lg:px-14 flex items-center justify-between gap-4">
        {/* Slide indicator bars with numbers */}
        <div
          className="flex items-center gap-2.5 sm:gap-3"
          role="tablist"
          aria-label="Hero slides"
        >
          {SLIDE_CONFIG.map((slide, idx) => {
            const isActive = idx === index
            return (
              <button
                key={slide.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Slide ${idx + 1}: ${t.home.heroSlides[slide.key].eyebrow}`}
                onClick={() => setIndex(idx)}
                className="group flex items-center gap-2 py-1 cursor-pointer"
              >
                <span
                  className={`text-[10.5px] font-medium tabular-nums transition-colors ${
                    isActive
                      ? 'text-[#DFC076]'
                      : 'text-[#FFF7E8]/50 group-hover:text-[#FFF7E8]/85'
                  }`}
                >
                  0{idx + 1}
                </span>
                <span className="relative block h-[2px] w-7 sm:w-12 bg-[#FFF7E8]/25 overflow-hidden">
                  {isActive && (
                    <motion.span
                      key={`bar-${index}-${paused}`}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: paused ? 0 : 1 }}
                      transition={{
                        duration: paused ? 0.2 : SLIDE_INTERVAL / 1000,
                        ease: 'linear',
                      }}
                      className="block h-full w-full bg-[#C6A04A] origin-left"
                    />
                  )}
                </span>
              </button>
            )
          })}
        </div>

        {/* Previous / Next arrow buttons */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous slide"
            className="w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center border border-[#C6A04A]/55 bg-[#3D1F19]/60 hover:bg-[#C6A04A] text-[#DFC076] hover:text-[#29221D] transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next slide"
            className="w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center border border-[#C6A04A]/55 bg-[#3D1F19]/60 hover:bg-[#C6A04A] text-[#DFC076] hover:text-[#29221D] transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </div>
      </div>
    </section>
  )
}
