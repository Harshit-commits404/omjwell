import { motion } from 'framer-motion'
import { LUXURY_EASE } from './MotionPrimitives'
import { GoldDivider } from './BrandMotifs'

export function PageHero({ eyebrow, title, subtitle, image = null, compact = false }) {
  return (
    <section
      className={`relative overflow-hidden bg-[#542C24] text-[#FFF7E8] bg-motif-dark ${
        compact ? 'py-20 sm:py-24' : 'py-24 sm:py-32'
      }`}
    >
      {image && (
        <>
          <img
            src={image}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover opacity-26 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#3D1F19]/88 via-[#542C24]/82 to-[#542C24]" />
        </>
      )}

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-10 text-center">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: LUXURY_EASE }}
          className="hi-normal-tracking text-[11px] font-medium tracking-[0.26em] uppercase text-[#DFC076]"
        >
          {eyebrow}
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.82, delay: 0.12, ease: LUXURY_EASE }}
          className="mt-4 font-display text-4xl sm:text-6xl font-medium tracking-[0.02em] leading-[1.12] text-[#FFF7E8]"
        >
          {title}
        </motion.h1>

        <GoldDivider className="my-6" dark />

        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.78, delay: 0.2, ease: LUXURY_EASE }}
            className="max-w-2xl mx-auto text-sm sm:text-base text-[#FFF7E8]/85 leading-relaxed font-light"
          >
            {subtitle}
          </motion.p>
        )}
      </div>
    </section>
  )
}
