import { useState } from 'react'
import { Check, Copy, GraduationCap, Heart, Linkedin, Mail } from 'lucide-react'
import { copyText } from '../utils'
import { Leaf, Sticker, TigerStripes } from './Decor'

const EMAIL = 'shwetabhadade622@gmail.com'
const LINKEDIN = 'https://www.linkedin.com/in/purva-bhadade-9b554039b'

export default function About() {
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    if (await copyText(EMAIL)) {
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    }
  }

  return (
    <section id="about" className="py-20 md:py-28">
      <div className="mx-auto max-w-4xl px-4 md:px-6">
        <div
          data-aos="zoom"
          className="relative overflow-hidden rounded-card bg-forest text-cream shadow-lift"
        >
          <TigerStripes className="h-4 bg-orange" />
          <Leaf className="absolute -right-4 -top-4 h-24 w-24 rotate-45 text-forest-mid/50" />

          <div className="flex flex-col gap-8 p-8 md:flex-row md:p-12">
            <div className="shrink-0">
              <div className="flex h-24 w-24 items-center justify-center rounded-full bg-orange font-display text-3xl font-bold text-cream shadow-lift">
                PB
              </div>
              <Leaf className="ml-14 mt-3 h-8 w-8 -rotate-45 text-orange" />
            </div>

            <div className="min-w-0">
              <Sticker tone="orange">
                <Heart size={14} /> About the maker
              </Sticker>
              <h2 className="mt-4 font-display text-3xl font-bold md:text-4xl">
                Purva Bhadade
              </h2>
              <p className="mt-2 flex items-center gap-2 text-sm font-semibold text-cream/85">
                <GraduationCap size={18} className="shrink-0 text-orange" />
                B.Tech, Information Technology — 2nd year, 3rd semester
              </p>
              <p className="mt-1 text-sm text-cream/70">
                Priyadarshini Bhagwati College of Engineering, Nagpur
              </p>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-cream/85 md:text-lg">
                "An IT engineering student from Nagpur who loves talking, learning and building
                useful things. Narangi is my way of showing off my city."
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <span className="flex items-center gap-2 rounded-full bg-forest-dark px-4 py-2.5 text-sm font-semibold">
                  <Mail size={16} className="text-orange" />
                  {EMAIL}
                </span>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex items-center gap-2 rounded-full bg-orange px-5 py-2.5 text-sm font-bold text-cream transition hover:-translate-y-0.5 hover:bg-orange-deep"
                >
                  {copied ? (
                    <>
                      <Check size={16} /> Copied
                    </>
                  ) : (
                    <>
                      <Copy size={16} /> Copy email
                    </>
                  )}
                </button>
                <a
                  href={LINKEDIN}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border-2 border-cream/30 px-5 py-2 text-sm font-bold text-cream transition hover:-translate-y-0.5 hover:border-orange hover:text-orange"
                >
                  <Linkedin size={16} /> LinkedIn
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
