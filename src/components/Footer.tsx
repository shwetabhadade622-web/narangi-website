import { Heart } from 'lucide-react'
import { OrangeSlice } from './Decor'

const links: Array<[string, string]> = [
  ['Home', '#home'],
  ['Explore', '#explore'],
  ['Food', '#food'],
  ['Plan', '#plan'],
  ['Quiz', '#quiz'],
  ['About', '#about'],
]

export default function Footer() {
  return (
    <footer className="bg-forest-dark pt-14 pb-8 text-cream">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-xs">
            <a href="#home" className="flex items-center gap-2.5" aria-label="Back to top">
              <OrangeSlice className="h-10 w-10" />
              <span className="font-display text-2xl font-bold tracking-wide">NARANGI</span>
            </a>
            <p className="mt-4 text-sm leading-relaxed text-cream/70">
              Nagpur, one orange at a time. A city guide with real places, real food and zero
              fake prices.
            </p>
          </div>

          <nav aria-label="Footer quick links">
            <p className="text-xs font-bold uppercase tracking-widest text-orange">Quick links</p>
            <ul className="mt-4 grid grid-cols-2 gap-x-10 gap-y-2.5">
              {links.map(([label, href]) => (
                <li key={href}>
                  <a
                    href={href}
                    className="text-sm text-cream/80 transition hover:text-orange"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-cream/10 pt-6 text-sm text-cream/60 sm:flex-row">
          <p>© {new Date().getFullYear()} NARANGI — Nagpur, one orange at a time.</p>
          <p className="flex items-center gap-1.5">
            Built with <Heart size={14} className="text-orange" fill="currentColor" /> in Nagpur
          </p>
        </div>
      </div>
    </footer>
  )
}
