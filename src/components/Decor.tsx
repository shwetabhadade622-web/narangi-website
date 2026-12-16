import { useState, type ReactNode } from 'react'

export function OrangeSlice({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <circle cx="32" cy="32" r="31" fill="#D9700A" />
      <circle cx="32" cy="32" r="27" fill="#FFF8EC" />
      <g fill="#F28C1B">
        {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
          <path
            key={a}
            transform={`translate(32 32) rotate(${a})`}
            d="M0 0 L0 -19 A19 19 0 0 1 13.44 -13.44 Z"
          />
        ))}
      </g>
      <circle cx="32" cy="32" r="3" fill="#FFF8EC" />
    </svg>
  )
}

export function Leaf({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <path d="M29 3C12 3 3 12 3 29c17 0 26-9 26-26Z" fill="currentColor" />
      <path
        d="M7 25C11 17 17 11 25 7"
        stroke="#FFF8EC"
        strokeWidth="1.5"
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function TigerFace({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <circle cx="17" cy="15" r="9" fill="#D9700A" />
      <circle cx="47" cy="15" r="9" fill="#D9700A" />
      <circle cx="17" cy="15" r="5" fill="#FCE6C8" />
      <circle cx="47" cy="15" r="5" fill="#FCE6C8" />
      <circle cx="32" cy="35" r="23" fill="#F28C1B" />
      <path
        d="M13 24c4-3 8-3 12-1M39 23c4-2 8-2 12 1"
        stroke="#1E2A24"
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
      />
      <path d="M20 32h5M39 32h5" stroke="#1E2A24" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="25" cy="30" r="2.5" fill="#1E2A24" />
      <circle cx="39" cy="30" r="2.5" fill="#1E2A24" />
      <path d="M29 40h6l-3 4z" fill="#1E2A24" />
      <path
        d="M28 46c2 2 6 2 8 0"
        stroke="#1E2A24"
        strokeWidth="2.5"
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function RotatingBadge({ className = '' }: { className?: string }) {
  return (
    <div className={`animate-spin-slow ${className}`}>
      <svg viewBox="0 0 120 120" className="h-full w-full" aria-hidden="true">
        <defs>
          <path id="narangi-ring" d="M60,60 m-45,0 a45,45 0 1,1 90,0 a45,45 0 1,1 -90,0" />
        </defs>
        <circle cx="60" cy="60" r="59" fill="#1F4D3A" />
        <text fill="#FFF8EC" fontSize="12.5" fontWeight="700" letterSpacing="2.5">
          <textPath href="#narangi-ring">NAGPUR • ORANGE CITY • ZERO MILE •</textPath>
        </text>
        <circle cx="60" cy="60" r="27" fill="#D9700A" />
        <circle cx="60" cy="60" r="23" fill="#FFF8EC" />
        <g fill="#F28C1B">
          {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
            <path
              key={a}
              transform={`translate(60 60) rotate(${a})`}
              d="M0 0 L0 -16 A16 16 0 0 1 11.31 -11.31 Z"
            />
          ))}
        </g>
        <circle cx="60" cy="60" r="3" fill="#FFF8EC" />
      </svg>
    </div>
  )
}

export function TigerStripes({ className = '' }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={className}
      style={{
        backgroundImage:
          'repeating-linear-gradient(115deg, #14352A 0 12px, transparent 12px 30px)',
      }}
    />
  )
}

type Tone = 'orange' | 'green' | 'cream'

export function Sticker({
  children,
  tone = 'orange',
  className = '',
}: {
  children: ReactNode
  tone?: Tone
  className?: string
}) {
  const tones: Record<Tone, string> = {
    orange: 'bg-orange text-cream',
    green: 'bg-forest text-cream',
    cream: 'bg-cream text-forest',
  }
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold uppercase tracking-widest shadow-soft ${tones[tone]} ${className}`}
    >
      {children}
    </span>
  )
}

export function Img({ src, alt, className = '' }: { src: string; alt: string; className?: string }) {
  const [failed, setFailed] = useState(false)
  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`bg-orange-pale ${className}`}
        aria-hidden={false}
      />
    )
  }
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      className={className}
      onError={() => setFailed(true)}
    />
  )
}
