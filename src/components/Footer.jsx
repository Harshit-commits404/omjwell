import { Link } from 'react-router-dom'
import { MapPin, Clock, Phone, MessageCircle, ExternalLink } from 'lucide-react'
import { BUSINESS, NAV_ROUTES } from '../config/business'
import { useLanguage } from '../context/LanguageContext'
import { BrandCrest, GoldDivider } from './BrandMotifs'

export function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="bg-[#3D1F19] text-[#FFF7E8] border-t border-[#C6A04A]/35 bg-motif-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-16 pb-10">
        {/* Centered brand signature */}
        <div className="flex flex-col items-center text-center mb-14">
          <BrandCrest className="w-12 h-12 mb-4" />
          <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[0.16em] text-[#FFF7E8]">
            {BUSINESS.name}
          </h2>
          <p className="hi-normal-tracking mt-2 text-xs tracking-[0.22em] uppercase text-[#DFC076]">
            {t.footer.tagline}
          </p>
          <GoldDivider className="mt-6" dark />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-[#C6A04A]/22">
          {/* Navigation */}
          <div className="lg:col-span-3">
            <h3 className="hi-normal-tracking text-[11px] font-body font-medium tracking-[0.22em] uppercase text-[#DFC076] mb-5">
              {t.footer.explore}
            </h3>
            <ul className="space-y-3">
              {NAV_ROUTES.map((route) => (
                <li key={route.path}>
                  <Link
                    to={route.path}
                    className="text-sm text-[#FFF7E8]/82 hover:text-[#DFC076] transition-colors inline-flex items-center gap-2 group"
                  >
                    <span className="h-[1px] w-0 bg-[#C6A04A] group-hover:w-4 transition-all duration-300" />
                    <span>{t.nav[route.key]}</span>
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href={BUSINESS.externalRates.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-[#DFC076] hover:text-[#FFF7E8] transition-colors inline-flex items-center gap-1.5"
                >
                  <span>{t.footer.ratesLink}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </li>
            </ul>
          </div>

          {/* Location & Hours */}
          <div className="lg:col-span-4">
            <h3 className="hi-normal-tracking text-[11px] font-body font-medium tracking-[0.22em] uppercase text-[#DFC076] mb-5">
              {t.footer.location}
            </h3>
            <div className="space-y-4 text-sm text-[#FFF7E8]/82 leading-relaxed">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#C6A04A] shrink-0 mt-1" />
                <div>
                  <p className="text-[#FFF7E8] font-medium">{BUSINESS.name}</p>
                  <p>{BUSINESS.address.line1}</p>
                  <p>{BUSINESS.address.line2}</p>
                  <a
                    href={BUSINESS.maps.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1.5 text-xs text-[#DFC076] hover:text-[#FFF7E8] transition-colors"
                  >
                    <span>{t.common.openMaps}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#C6A04A] shrink-0 mt-0.5" />
                <div>
                  <p className="text-[#FFF7E8]">{BUSINESS.hours.display}</p>
                  <p className="text-xs text-[#FFF7E8]/70">{t.showroom.hoursNote}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Equal Owners Contact */}
          <div className="lg:col-span-5">
            <h3 className="hi-normal-tracking text-[11px] font-body font-medium tracking-[0.22em] uppercase text-[#DFC076] mb-5">
              {t.footer.directContact}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {BUSINESS.owners.map((owner) => (
                <div
                  key={owner.phoneRaw}
                  className="bg-[#542C24]/75 border border-[#C6A04A]/28 p-4 flex flex-col justify-between gap-3"
                >
                  <div>
                    <p className="font-display text-xl text-[#FFF7E8]">
                      {owner.name}
                    </p>
                    <p className="text-[10.5px] text-[#DFC076] mt-0.5">
                      {t.owners.cards[owner.id].role}
                    </p>
                    <p className="text-sm text-[#FFF7E8]/90 mt-2 tracking-wide">
                      {owner.phoneDisplay}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 pt-2 border-t border-[#C6A04A]/18">
                    <a
                      href={owner.telLink}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 py-1.5 border border-[#C6A04A]/45 text-[11px] text-[#DFC076] hover:bg-[#C6A04A] hover:text-[#29221D] transition-colors"
                      aria-label={`Call ${owner.name}`}
                    >
                      <Phone className="w-3 h-3" />
                      <span>{t.common.call}</span>
                    </a>
                    <a
                      href={owner.whatsappLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-1.5 py-1.5 bg-[#C6A04A] text-[#29221D] text-[11px] font-medium hover:bg-[#DFC076] transition-colors"
                      aria-label={`WhatsApp ${owner.name}`}
                    >
                      <MessageCircle className="w-3 h-3" />
                      <span>{t.common.whatsapp}</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Disclaimers & Copyright */}
        <div className="pt-8 space-y-4">
          <p className="text-[11px] text-[#FFF7E8]/62 text-center max-w-4xl mx-auto leading-relaxed">
            {t.common.imageryNote}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-[#FFF7E8]/68">
            <p>
              © {new Date().getFullYear()} {BUSINESS.name}. {t.footer.copyright}
            </p>
            <p>{t.footer.ownershipLine}</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
