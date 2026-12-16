import { useEffect, useRef, useState } from 'react'
import { Check, Clock, Compass, Leaf as LeafIcon } from 'lucide-react'
import { places, type Category } from '../data'
import { loadJSON, requestAddPlace, saveJSON } from '../utils'
import { Img, Sticker, TigerFace } from './Decor'

const filters: Array<'All' | Category> = ['All', 'Heritage', 'Nature', 'Spiritual', 'Lakes']

function TigerGame() {
  const [playing, setPlaying] = useState(false)
  const [timeLeft, setTimeLeft] = useState(20)
  const [score, setScore] = useState(0)
  const [best, setBest] = useState(0)
  const [tiger, setTiger] = useState(() => Math.floor(Math.random() * 12))
  const [shake, setShake] = useState<number | null>(null)
  useEffect(() => {
    setBest(loadJSON('narangi-tiger-best', 0))
  }, [])

  useEffect(() => {
    if (!playing) return
    if (timeLeft <= 0) {
      setPlaying(false)
      if (score > best) {
        setBest(score)
        saveJSON('narangi-tiger-best', score)
      }
      return
    }
    const t = window.setTimeout(() => setTimeLeft((s) => s - 1), 1000)
    return () => window.clearTimeout(t)
  }, [playing, timeLeft, score, best])

  const start = () => {
    setScore(0)
    setTimeLeft(20)
    setTiger(Math.floor(Math.random() * 12))
    setPlaying(true)
  }

  const tap = (i: number) => {
    if (!playing) return
    if (i === tiger) {
      setScore((s) => s + 1)
      setTiger(Math.floor(Math.random() * 12))
    } else {
      setShake(i)
      window.setTimeout(() => setShake(null), 400)
    }
  }

  return (
    <div
      data-aos="zoom"
      className="mx-auto mt-10 grid max-w-4xl items-center gap-8 rounded-card bg-forest p-6 text-cream shadow-lift md:grid-cols-2 md:p-10"
    >
      <div>
        <Sticker tone="orange">
          <TigerFace className="h-4 w-4" /> Bonus: Tiger spotting
        </Sticker>
        <h3 className="mt-4 font-display text-2xl font-bold md:text-3xl">
          Practise for Tadoba
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-cream/80">
          Real safaris need patience. This one needs 20 seconds. Tap the tiger every time it
          peeks out from the leaves — how many can you spot?
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-6">
          <div>
            <p className="font-display text-3xl font-bold text-orange">{score}</p>
            <p className="text-xs uppercase tracking-widest text-cream/60">Spotted</p>
          </div>
          <div>
            <p className="font-display text-3xl font-bold text-cream">{best}</p>
            <p className="text-xs uppercase tracking-widest text-cream/60">Best</p>
          </div>
          <button
            type="button"
            onClick={start}
            className="rounded-full bg-orange px-6 py-3 font-bold text-cream transition hover:-translate-y-0.5 hover:bg-orange-deep"
          >
            {playing ? 'Restart' : score > 0 || best > 0 ? 'Play again' : 'Start spotting'}
          </button>
        </div>
        {playing && (
          <div className="mt-5">
            <div className="h-2 overflow-hidden rounded-full bg-forest-dark">
              <div
                className="h-full rounded-full bg-orange transition-all duration-1000 ease-linear"
                style={{ width: `${(timeLeft / 20) * 100}%` }}
              />
            </div>
            <p className="mt-2 text-xs text-cream/60">{timeLeft}s left</p>
          </div>
        )}
      </div>

      <div
        className="grid grid-cols-4 gap-2.5 rounded-card bg-forest-dark p-3"
        role="group"
        aria-label="Tiger spotting game board"
      >
        {Array.from({ length: 12 }, (_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => tap(i)}
            aria-label={`Bush ${i + 1}`}
            className={`flex aspect-square items-center justify-center rounded-2xl bg-forest-mid/60 transition hover:bg-forest-mid ${
              shake === i ? 'animate-shake' : ''
            }`}
          >
            {playing && i === tiger ? (
              <TigerFace className="h-4/5 w-4/5" />
            ) : (
              <LeafIcon className="h-1/2 w-1/2 text-forest-mid" />
            )}
          </button>
        ))}
      </div>
    </div>
  )
}

export default function Explore() {
  const [filter, setFilter] = useState<'All' | Category>('All')
  const [added, setAdded] = useState<string | null>(null)

  const shown = places.filter((p) => filter === 'All' || p.category === filter)

  const plan = (id: string) => {
    requestAddPlace(id)
    setAdded(id)
    window.setTimeout(() => setAdded((a) => (a === id ? null : a)), 2000)
    document.getElementById('plan')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="explore" className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="max-w-2xl" data-aos="fade-up">
          <Sticker tone="green">
            <Compass size={14} /> Explore
          </Sticker>
          <h2 className="mt-4 font-display text-4xl font-bold text-forest md:text-5xl">
            Six reasons to love this city
          </h2>
          <p className="mt-4 text-lg text-ink/70">
            From a stone that marks the middle of India to a forest full of stripes — pick a
            mood, we'll pick the place.
          </p>
        </div>

        <div
          data-aos="fade-up"
          style={{ animationDelay: '120ms' }}
          className="mt-8 flex flex-wrap gap-2.5"
          role="group"
          aria-label="Filter places by category"
        >
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              aria-pressed={filter === f}
              className={`rounded-full px-5 py-2 text-sm font-bold transition ${
                filter === f
                  ? 'bg-forest text-cream shadow-soft'
                  : 'border-2 border-forest/25 text-forest hover:border-forest'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {shown.map((p, i) => (
            <article
              key={p.id}
              data-aos="fade-up"
              style={{ animationDelay: `${(i % 3) * 90}ms` }}
              className="group flex flex-col overflow-hidden rounded-card bg-white shadow-soft transition duration-300 hover:-translate-y-2 hover:shadow-lift"
            >
              <div className="relative h-48 overflow-hidden bg-orange-pale">
                <Img
                  src={p.img}
                  alt={p.alt}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <Sticker
                  tone={p.tag ? 'orange' : 'green'}
                  className={`absolute left-3 top-3 ${p.tag ? 'rotate-2' : '-rotate-2'}`}
                >
                  {p.tag ?? p.category}
                </Sticker>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-xl font-bold text-forest">{p.name}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-ink/75">{p.desc}</p>
                <p className="mt-4 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-forest/70">
                  <Clock size={14} /> Best time: {p.bestTime}
                </p>
                <button
                  type="button"
                  onClick={() => plan(p.id)}
                  className={`mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full py-2.5 font-bold transition ${
                    added === p.id
                      ? 'bg-forest text-cream'
                      : 'bg-orange text-cream hover:bg-orange-deep'
                  }`}
                >
                  {added === p.id ? (
                    <>
                      <Check size={16} /> Added to my plan
                    </>
                  ) : (
                    'Plan it'
                  )}
                </button>
              </div>
            </article>
          ))}
        </div>

        <TigerGame />
      </div>
    </section>
  )
}
