import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { OrangeSlice } from './Decor'

const links: Array<[string, string]> = [
  ['Home', '#home'],
  ['Explore', '#explore'],
  ['Food', '#food'],
  ['Plan', '#plan'],
  ['Quiz', '#quiz'],
  ['About', '#about'],
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement
      const max = h.scrollHeight - h.clientHeight
      setProgress(max > 0 ? (h.scrollTop / max) * 100 : 0)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-forest text-cream shadow-soft">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 md:h-20 md:px-6">
        <a href="#home" className="flex items-center gap-2.5" aria-label="NARANGI home">
          <OrangeSlice className="h-9 w-9" />
          <span className="font-display text-xl font-bold tracking-wide md:text-2xl">
            NARANGI
          </span>
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Main navigation">
          {links.map(([label, href]) => (
            <a
              key={href}
              href={href}
              className="rounded-full px-2 py-1 text-sm font-medium text-cream/85 transition hover:text-orange"
            >
              {label}
            </a>
          ))}
          <a
            href="#plan"
            className="rounded-full bg-orange px-5 py-2 text-sm font-bold text-cream transition hover:-translate-y-0.5 hover:bg-orange-deep"
          >
            Plan my day
          </a>
        </nav>

        <button
          type="button"
          className="rounded-full p-2 md:hidden"
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {open && (
        <nav
          className="border-t border-cream/10 bg-forest px-4 pb-6 pt-2 md:hidden"
          aria-label="Mobile navigation"
        >
          {links.map(([label, href]) => (
            <a
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className="block rounded-xl px-3 py-3 font-display text-lg text-cream/90 transition hover:bg-forest-mid hover:text-orange"
            >
              {label}
            </a>
          ))}
        </nav>
      )}

      <div
        className="absolute inset-x-0 bottom-0 h-1 origin-left bg-orange"
        style={{ transform: `scaleX(${progress / 100})` }}
        aria-hidden="true"
      />
    </header>
  )
}
