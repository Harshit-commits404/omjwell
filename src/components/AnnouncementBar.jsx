import { MapPin, Clock, ExternalLink } from 'lucide-react'
import { BUSINESS } from '../config/business'
import { useLanguage } from '../context/LanguageContext'

export function AnnouncementBar() {
  const { t } = useLanguage()

  return (
    <div className="bg-[#3D1F19] text-[#FFF7E8] border-b border-[#C6A04A]/25 text-[11px] tracking-[0.12em]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-9 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2 truncate">
          <MapPin className="w-3 h-3 text-[#C6A04A] shrink-0" />
          <span className="truncate text-[#FFF7E8]/85">
            {BUSINESS.address.short}
          </span>
        </div>

        <div className="hidden md:flex items-center gap-2 text-[#DFC076]">
          <span>{t.announcement.tagline}</span>
        </div>

        <div className="flex items-center gap-4 shrink-0">
          <span className="hidden sm:inline-flex items-center gap-1.5 text-[#FFF7E8]/85">
            <Clock className="w-3 h-3 text-[#C6A04A]" />
            {BUSINESS.hours.display}
          </span>
          <a
            href={BUSINESS.externalRates.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[#DFC076] hover:text-[#FFF7E8] transition-colors"
            title="External market reference (IBJA)"
          >
            <span>{t.announcement.marketRates}</span>
            <ExternalLink className="w-2.5 h-2.5" />
          </a>
        </div>
      </div>
    </div>
  )
}
