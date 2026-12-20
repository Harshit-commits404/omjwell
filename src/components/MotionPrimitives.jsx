import { motion } from 'framer-motion'

export const LUXURY_EASE = [0.22, 1, 0.36, 1]

export function Reveal({
  children,
  className = '',
  delay = 0,
  y = 24,
  duration = 0.78,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration, delay, ease: LUXURY_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export function ImageCurtain({
  src,
  alt,
  className = '',
  imgClassName = '',
  delay = 0.08,
  priority = false,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 1.03 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.9, delay, ease: LUXURY_EASE }}
      className={`overflow-hidden ${className}`}
    >
      <img
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        className={`w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 ${imgClassName}`}
      />
    </motion.div>
  )
}

export function SectionEyebrow({ children, light = false }) {
  return (
    <span
      className={`hi-normal-tracking inline-flex items-center gap-2.5 text-[11px] font-medium tracking-[0.24em] uppercase ${
        light ? 'text-[#DFC076]' : 'text-[#B85C24]'
      }`}
    >
      <span
        className={`h-[1px] w-7 ${light ? 'bg-[#C6A04A]/80' : 'bg-[#B85C24]/70'}`}
        aria-hidden="true"
      />
      {children}
    </span>
  )
}
