/**
 * Minimal traditional geometric emblems & hairline dividers.
 * Subtle cultural inspiration without excessive ornamentation.
 */

export function BrandCrest({ className = 'w-9 h-9', color = '#C6A04A' }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Outer temple-inspired diamond frame */}
      <path
        d="M32 4 L57 32 L32 60 L7 32 Z"
        stroke={color}
        strokeWidth="1.5"
        opacity="0.95"
      />
      {/* Subtle inner lotus-arch silhouette */}
      <path
        d="M21 43 V29 C21 21.5 26 17 32 13 C38 17 43 21.5 43 29 V43 Z"
        stroke={color}
        strokeWidth="1.2"
        opacity="0.72"
      />
      {/* Central diamond bindi */}
      <path
        d="M32 23 L38 32 L32 41 L26 32 Z"
        fill={color}
        opacity="0.9"
      />
      <circle cx="32" cy="9" r="1.6" fill={color} />
      <circle cx="32" cy="55" r="1.6" fill={color} />
    </svg>
  )
}

export function GoldDivider({ className = '', dark = false }) {
  const lineClass = dark
    ? 'bg-gradient-to-r from-transparent via-[#C6A04A]/65 to-transparent'
    : 'bg-gradient-to-r from-transparent via-[#C6A04A]/85 to-transparent'
  return (
    <div
      className={`flex items-center justify-center gap-3 ${className}`}
      aria-hidden="true"
    >
      <span className={`h-[1px] w-14 sm:w-20 ${lineClass}`} />
      <svg
        width="18"
        height="12"
        viewBox="0 0 18 12"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M9 1 L13 6 L9 11 L5 6 Z"
          stroke="#C6A04A"
          strokeWidth="1.15"
          fill="#C6A04A"
          fillOpacity="0.22"
        />
        <circle cx="1.5" cy="6" r="1" fill="#C6A04A" />
        <circle cx="16.5" cy="6" r="1" fill="#C6A04A" />
      </svg>
      <span className={`h-[1px] w-14 sm:w-20 ${lineClass}`} />
    </div>
  )
}

export function HeritageArchRule({ className = '', stroke = '#C6A04A' }) {
  return (
    <svg
      viewBox="0 0 400 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M0 24 H145 C165 24 182 14 200 4 C218 14 235 24 255 24 H400"
        stroke={stroke}
        strokeWidth="1"
        strokeOpacity="0.55"
      />
      <circle cx="200" cy="4" r="2.4" fill={stroke} fillOpacity="0.85" />
    </svg>
  )
}
