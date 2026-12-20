import { useState } from 'react'
import {
  Phone,
  MessageCircle,
  MapPin,
  Clock,
  ExternalLink,
  Send,
} from 'lucide-react'
import { BUSINESS } from '../config/business'
import { CATEGORY_ITEMS } from '../data/collections'
import { useLanguage } from '../context/LanguageContext'
import { PageHero } from '../components/PageHero'
import { Reveal, SectionEyebrow } from '../components/MotionPrimitives'
import { ShowroomSection } from '../components/ShowroomSection'

export function ContactPage() {
  const { t, lang } = useLanguage()
  const page = t.pages.contact
  const [name, setName] = useState('')
  const [categoryKey, setCategoryKey] = useState('gold')
  const [message, setMessage] = useState('')

  const selectedTopic =
    categoryKey === 'general'
      ? page.generalOption
      : t.categories[categoryKey].name

  const buildMessage = (ownerName) => {
    const first = ownerName.split(' ')[0]
    const base = t.common.whatsappPrefill(first, selectedTopic)
    const sender = name.trim()
      ? lang === 'hi'
        ? ` मेरा नाम ${name.trim()} है।`
        : ` My name is ${name.trim()}.`
      : ''
    const note = message.trim() ? ` ${message.trim()}` : ''
    return `${base}${sender}${note}`
  }

  return (
    <div className="bg-[#FFF7E8] text-[#29221D]">
      <PageHero
        eyebrow={page.heroEyebrow}
        title={page.heroTitle}
        subtitle={page.heroSubtitle}
        image="/images/cat-temple.jpg"
        compact
      />

      <section className="py-16 sm:py-24 bg-[#FFF7E8] bg-motif-light">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10">
          <Reveal className="text-center max-w-2xl mx-auto mb-12">
            <div className="flex justify-center">
              <SectionEyebrow>{page.directEyebrow}</SectionEyebrow>
            </div>
            <h2 className="mt-4 font-display text-3xl sm:text-5xl font-medium text-[#542C24]">
              {page.directTitle}
            </h2>
          </Reveal>

          {/* Equal Owner Contact Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 mb-16">
            {BUSINESS.owners.map((owner, idx) => {
              const copy = t.owners.cards[owner.id]
              return (
                <Reveal
                  key={owner.phoneRaw}
                  delay={idx * 0.1}
                  className="bg-[#FFFCF5] border border-[#C6A04A]/55 p-8 shadow-[0_14px_36px_rgba(84,44,36,0.06)] flex flex-col justify-between gap-6"
                >
                  <div>
                    <h3 className="font-display text-3xl sm:text-4xl font-semibold text-[#542C24]">
                      {owner.name}
                    </h3>
                    <p className="hi-normal-tracking text-[11px] font-medium tracking-[0.2em] uppercase text-[#B85C24] mt-1">
                      {copy.role} • {BUSINESS.name}
                    </p>
                    <a
                      href={owner.telLink}
                      className="block mt-4 font-body text-2xl sm:text-[30px] font-semibold tracking-[0.04em] text-[#29221D] hover:text-[#8E242B] transition-colors tabular-nums"
                    >
                      +91 {owner.phoneRaw.slice(0, 5)} {owner.phoneRaw.slice(5)}
                    </a>
                    <p className="mt-2 text-xs text-[#5A4B40] leading-relaxed">
                      {copy.focus}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <a
                      href={owner.telLink}
                      className={`hi-normal-tracking inline-flex items-center justify-center gap-2 py-3.5 border border-[#542C24] text-[#542C24] hover:bg-[#542C24] hover:text-[#FFF7E8] font-medium transition-colors ${
                        lang === 'hi'
                          ? 'text-xs tracking-normal'
                          : 'text-[11px] tracking-[0.16em] uppercase'
                      }`}
                    >
                      <Phone className="w-3.5 h-3.5" />
                      <span>
                        {t.common.call} {owner.phoneRaw}
                      </span>
                    </a>
                    <a
                      href={owner.whatsappLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`hi-normal-tracking inline-flex items-center justify-center gap-2 py-3.5 bg-[#C6A04A] hover:bg-[#DFC076] text-[#29221D] font-semibold transition-colors ${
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

          {/* Frontend-only WhatsApp Enquiry Composer */}
          <Reveal className="bg-[#542C24] text-[#FFF7E8] border border-[#C6A04A]/50 p-7 sm:p-10 lg:p-12 bg-motif-dark">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-5 space-y-5">
                <SectionEyebrow light>{page.composerEyebrow}</SectionEyebrow>
                <h3 className="font-display text-3xl sm:text-4xl font-medium leading-[1.15]">
                  {page.composerTitle}
                </h3>
                <p className="text-sm text-[#FFF7E8]/80 leading-relaxed font-light">
                  {page.composerSubtitle}
                </p>

                <div className="space-y-3 pt-2 text-xs text-[#FFF7E8]/85">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-[#C6A04A] shrink-0 mt-0.5" />
                    <span>{BUSINESS.address.full}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Clock className="w-4 h-4 text-[#C6A04A] shrink-0" />
                    <span>{BUSINESS.hours.display}</span>
                  </div>
                  <a
                    href={BUSINESS.externalRates.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#DFC076] hover:text-[#FFF7E8] pt-1"
                  >
                    <span>{page.externalRateLink}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-7 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="block">
                    <span className="hi-normal-tracking block text-[11px] tracking-[0.16em] uppercase text-[#DFC076] mb-2">
                      {page.nameLabel}
                    </span>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={page.namePlaceholder}
                      className="w-full bg-[#3D1F19]/88 border border-[#C6A04A]/40 px-4 py-3 text-sm text-[#FFF7E8] placeholder:text-[#FFF7E8]/45 focus:border-[#DFC076] outline-none"
                    />
                  </label>

                  <label className="block">
                    <span className="hi-normal-tracking block text-[11px] tracking-[0.16em] uppercase text-[#DFC076] mb-2">
                      {page.categoryLabel}
                    </span>
                    <select
                      value={categoryKey}
                      onChange={(e) => setCategoryKey(e.target.value)}
                      className="w-full bg-[#3D1F19]/88 border border-[#C6A04A]/40 px-4 py-3 text-sm text-[#FFF7E8] focus:border-[#DFC076] outline-none"
                    >
                      {CATEGORY_ITEMS.map((item) => (
                        <option
                          key={item.id}
                          value={item.id}
                          className="bg-[#3D1F19]"
                        >
                          {t.categories[item.id].name}
                        </option>
                      ))}
                      <option value="general" className="bg-[#3D1F19]">
                        {page.generalOption}
                      </option>
                    </select>
                  </label>
                </div>

                <label className="block">
                  <span className="hi-normal-tracking block text-[11px] tracking-[0.16em] uppercase text-[#DFC076] mb-2">
                    {page.noteLabel}
                  </span>
                  <textarea
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={page.notePlaceholder}
                    className="w-full bg-[#3D1F19]/88 border border-[#C6A04A]/40 px-4 py-3 text-sm text-[#FFF7E8] placeholder:text-[#FFF7E8]/45 focus:border-[#DFC076] outline-none resize-none"
                  />
                </label>

                <div className="pt-2">
                  <p className="hi-normal-tracking text-[11px] tracking-[0.16em] uppercase text-[#DFC076] mb-2.5">
                    {page.sendToLabel}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {BUSINESS.owners.map((owner) => (
                      <a
                        key={owner.phoneRaw}
                        href={owner.whatsappWithMessage(buildMessage(owner.name))}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 py-3.5 px-4 bg-[#C6A04A] hover:bg-[#DFC076] text-[#29221D] text-xs font-semibold transition-colors"
                      >
                        <Send className="w-3.5 h-3.5" />
                        <span>{owner.name}</span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <ShowroomSection />
    </div>
  )
}
