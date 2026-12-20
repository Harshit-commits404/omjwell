import { useEffect, useState } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X, Phone, MessageCircle, Globe } from 'lucide-react'
import { BUSINESS, NAV_ROUTES } from '../config/business'
import { useLanguage } from '../context/LanguageContext'
import { BrandCrest } from './BrandMotifs'
import { LUXURY_EASE } from './MotionPrimitives'

function LanguageSwitcher({ compact = false }) {
  const { lang, setLang } = useLanguage()

  return (
    <div
      className={`inline-flex items-center border border-[#C6A04A]/55 bg-[#3D1F19]/80 p-0.5 ${
        compact ? 'text-[10.5px]' : 'text-[11px]'
      }`}
      role="group"
      aria-label="Language switcher"
    >
      {!compact && (
        <Globe className="w-3 h-3 text-[#C6A04A] ml-1.5 mr-1 hidden xl:block" aria-hidden="true" />
      )}
      <button
        type="button"
        onClick={() => setLang('en')}
        className={`px-2.5 py-1 font-medium tracking-[0.12em] transition-colors cursor-pointer ${
          lang === 'en'
            ? 'bg-[#C6A04A] text-[#29221D]'
            : 'text-[#FFF7E8]/85 hover:text-[#DFC076]'
        }`}
        aria-pressed={lang === 'en'}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLang('hi')}
        className={`px-2.5 py-1 font-devanagari font-medium transition-colors cursor-pointer ${
          lang === 'hi'
            ? 'bg-[#C6A04A] text-[#29221D]'
            : 'text-[#FFF7E8]/85 hover:text-[#DFC076]'
        }`}
        aria-pressed={lang === 'hi'}
      >
        हिंदी
      </button>
    </div>
  )
}

export function Navbar() {
  const { t, lang } = useLanguage()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-all duration-500 ${
          scrolled
            ? 'bg-[#542C24]/97 backdrop-blur-md shadow-[0_8px_30px_rgba(41,34,29,0.28)] border-b border-[#C6A04A]/35'
            : 'bg-[#542C24] border-b border-[#C6A04A]/22'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="h-[74px] sm:h-[82px] flex items-center justify-between gap-3">
            {/* Brand Wordmark (stays OM JEWELLERS in both languages) */}
            <Link
              to="/"
              className="flex items-center gap-2.5 sm:gap-3 group shrink-0"
              aria-label="OM JEWELLERS Home"
            >
              <BrandCrest className="w-8 h-8 sm:w-10 sm:h-10 transition-transform duration-500 group-hover:scale-105" />
              <div className="flex flex-col leading-none">
                <span className="font-display text-[20px] sm:text-[25px] font-semibold tracking-[0.14em] text-[#FFF7E8] group-hover:text-[#DFC076] transition-colors">
                  {BUSINESS.name}
                </span>
                <span className="text-[9px] sm:text-[10px] tracking-[0.24em] uppercase text-[#DFC076] mt-1">
                  Raebareli
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav
              className="hidden lg:flex items-center gap-6 xl:gap-8"
              aria-label="Primary Navigation"
            >
              {NAV_ROUTES.map((route) => (
                <NavLink
                  key={route.path}
                  to={route.path}
                  end={route.path === '/'}
                  className={({ isActive }) =>
                    `hi-normal-tracking relative py-2 font-medium transition-colors whitespace-nowrap ${
                      lang === 'hi'
                        ? 'text-[13.5px] tracking-normal'
                        : 'text-[11.5px] tracking-[0.16em] uppercase'
                    } ${
                      isActive
                        ? 'text-[#DFC076]'
                        : 'text-[#FFF7E8]/88 hover:text-[#DFC076]'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span>{t.nav[route.key]}</span>
                      {isActive && (
                        <motion.span
                          layoutId="nav-active-underline"
                          transition={{ duration: 0.4, ease: LUXURY_EASE }}
                          className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#C6A04A]"
                        />
                      )}
                    </>
                  )}
                </NavLink>
              ))}
            </nav>

            {/* Desktop Language Switcher + CTA */}
            <div className="hidden lg:flex items-center gap-3 shrink-0">
              <LanguageSwitcher />
              <Link
                to="/contact"
                className={`hi-normal-tracking inline-flex items-center px-4 py-2 border border-[#C6A04A]/80 text-[#DFC076] hover:bg-[#C6A04A] hover:text-[#29221D] font-medium transition-all duration-300 whitespace-nowrap ${
                  lang === 'hi'
                    ? 'text-[12.5px] tracking-normal'
                    : 'text-[10.5px] tracking-[0.18em] uppercase'
                }`}
              >
                {t.nav.visitShowroom}
              </Link>
            </div>

            {/* Mobile Controls: EN / हिंदी switcher + Menu button */}
            <div className="flex lg:hidden items-center gap-2 shrink-0">
              <LanguageSwitcher compact />
              <button
                type="button"
                onClick={() => setMenuOpen((prev) => !prev)}
                className="p-2 text-[#FFF7E8] hover:text-[#DFC076] border border-[#C6A04A]/40 transition-colors"
                aria-label={menuOpen ? t.nav.menuClose : t.nav.menuOpen}
                aria-expanded={menuOpen}
              >
                {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 z-50 bg-[#29221D]/70 backdrop-blur-sm lg:hidden"
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.4, ease: LUXURY_EASE }}
              className="fixed top-0 right-0 bottom-0 z-50 w-[86%] max-w-sm bg-[#542C24] border-l border-[#C6A04A]/35 text-[#FFF7E8] flex flex-col justify-between p-6 lg:hidden overflow-y-auto"
              aria-label="Mobile Navigation"
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-[#C6A04A]/25">
                  <div className="flex items-center gap-2.5">
                    <BrandCrest className="w-8 h-8" />
                    <div>
                      <p className="font-display text-xl font-semibold tracking-[0.12em]">
                        {BUSINESS.name}
                      </p>
                      <p className="text-[10px] tracking-[0.18em] uppercase text-[#DFC076]">
                        Raebareli
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setMenuOpen(false)}
                    className="p-2 border border-[#C6A04A]/35 text-[#DFC076]"
                    aria-label={t.nav.menuClose}
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <nav className="mt-7 flex flex-col">
                  {NAV_ROUTES.map((route, idx) => (
                    <motion.div
                      key={route.path}
                      initial={{ opacity: 0, x: 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        delay: 0.06 + idx * 0.05,
                        duration: 0.36,
                        ease: LUXURY_EASE,
                      }}
                    >
                      <NavLink
                        to={route.path}
                        end={route.path === '/'}
                        onClick={() => setMenuOpen(false)}
                        className={({ isActive }) =>
                          `flex items-center justify-between py-4 border-b border-[#C6A04A]/15 font-display text-2xl transition-colors ${
                            isActive
                              ? 'text-[#DFC076]'
                              : 'text-[#FFF7E8]/92 hover:text-[#DFC076]'
                          }`
                        }
                      >
                        <span>{t.nav[route.key]}</span>
                        <span className="text-[11px] font-body tracking-[0.16em] text-[#C6A04A]/70">
                          0{idx + 1}
                        </span>
                      </NavLink>
                    </motion.div>
                  ))}
                </nav>
              </div>

              {/* Equal dual co-owner contacts inside drawer */}
              <div className="mt-8 pt-6 border-t border-[#C6A04A]/25 space-y-4">
                <p className="hi-normal-tracking text-[11px] tracking-[0.2em] uppercase text-[#DFC076]">
                  {t.nav.speakOwners}
                </p>
                <div className="space-y-3">
                  {BUSINESS.owners.map((owner) => (
                    <div
                      key={owner.phoneRaw}
                      className="bg-[#3D1F19]/85 border border-[#C6A04A]/25 p-3.5"
                    >
                      <div className="flex items-center justify-between gap-2 mb-2.5">
                        <span className="font-display text-lg text-[#FFF7E8]">
                          {owner.name}
                        </span>
                        <span className="text-[10px] text-[#DFC076]">
                          {t.common.coOwner}
                        </span>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <a
                          href={owner.telLink}
                          className="inline-flex items-center justify-center gap-1.5 py-2 border border-[#C6A04A]/45 text-[#DFC076] text-[11px] hover:bg-[#C6A04A] hover:text-[#29221D] transition-colors"
                        >
                          <Phone className="w-3.5 h-3.5" />
                          <span>{t.common.call}</span>
                        </a>
                        <a
                          href={owner.whatsappLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-1.5 py-2 bg-[#C6A04A] text-[#29221D] text-[11px] font-medium hover:bg-[#DFC076] transition-colors"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                          <span>{t.common.whatsapp}</span>
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
                <p className="text-[11px] text-[#FFF7E8]/72 leading-relaxed">
                  {BUSINESS.address.full}
                  <br />
                  {t.nav.openDailyLabel}: {BUSINESS.hours.display}
                </p>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
