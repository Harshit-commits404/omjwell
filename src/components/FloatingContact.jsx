import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { MessageCircle, Phone, X } from 'lucide-react'
import { BUSINESS } from '../config/business'
import { useLanguage } from '../context/LanguageContext'
import { LUXURY_EASE } from './MotionPrimitives'

export function FloatingContact() {
  const { t } = useLanguage()
  const [open, setOpen] = useState(false)

  return (
    <div className="fixed bottom-5 right-5 z-30 flex flex-col items-end">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.26, ease: LUXURY_EASE }}
            className="mb-3 w-72 bg-[#542C24] border border-[#C6A04A]/60 text-[#FFF7E8] p-4 shadow-[0_18px_45px_rgba(41,34,29,0.42)]"
          >
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#C6A04A]/28">
              <div>
                <p className="hi-normal-tracking text-[10px] tracking-[0.2em] uppercase text-[#DFC076]">
                  {t.common.equalOwnersBadge}
                </p>
                <p className="font-display text-lg leading-tight">
                  {BUSINESS.name}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="p-1 text-[#FFF7E8]/75 hover:text-[#DFC076]"
                aria-label={t.common.closePanel}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2.5">
              {BUSINESS.owners.map((owner) => (
                <div
                  key={owner.phoneRaw}
                  className="border border-[#C6A04A]/28 bg-[#3D1F19]/85 p-3"
                >
                  <div className="flex items-baseline justify-between mb-2">
                    <span className="font-display text-base text-[#FFF7E8]">
                      {owner.name}
                    </span>
                    <span className="text-[10.5px] text-[#DFC076]">
                      {owner.phoneRaw}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <a
                      href={owner.telLink}
                      className="inline-flex items-center justify-center gap-1 py-1.5 border border-[#C6A04A]/45 text-[10.5px] text-[#DFC076] hover:bg-[#C6A04A] hover:text-[#29221D] transition-colors"
                    >
                      <Phone className="w-3 h-3" />
                      <span>{t.common.call}</span>
                    </a>
                    <a
                      href={owner.whatsappLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1 py-1.5 bg-[#C6A04A] text-[#29221D] text-[10.5px] font-medium hover:bg-[#DFC076] transition-colors"
                    >
                      <MessageCircle className="w-3 h-3" />
                      <span>{t.common.whatsapp}</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="inline-flex items-center gap-2 px-4 py-3 bg-[#8E242B] hover:bg-[#542C24] text-[#FFF7E8] border border-[#C6A04A]/80 shadow-[0_10px_28px_rgba(41,34,29,0.34)] transition-all duration-300 cursor-pointer"
        aria-label={open ? t.common.closePanel : t.common.whatsapp}
      >
        {open ? (
          <X className="w-4 h-4 text-[#DFC076]" />
        ) : (
          <MessageCircle className="w-4 h-4 text-[#DFC076]" />
        )}
        <span className="hi-normal-tracking text-[11px] font-medium tracking-[0.14em] uppercase hidden sm:inline">
          {t.common.whatsapp}
        </span>
      </button>
    </div>
  )
}
