import { useRef, useState } from 'react'
import { Flame, Soup } from 'lucide-react'
import { dishes, pickerMap, type Mood, type TimeOfDay } from '../data'
import { burstConfetti } from '../utils'
import { Img, Sticker } from './Decor'

const heatFlames: Record<string, number> = { Mild: 1, Medium: 2, Fire: 3 }

const moods: Array<{ key: Mood; label: string }> = [
  { key: 'spicy', label: 'Spicy' },
  { key: 'sweet', label: 'Sweet' },
  { key: 'light', label: 'Light' },
]

const times: Array<{ key: TimeOfDay; label: string }> = [
  { key: 'morning', label: 'Morning' },
  { key: 'afternoon', label: 'Afternoon' },
  { key: 'evening', label: 'Evening' },
]

export default function Food() {
  const [mood, setMood] = useState<Mood | null>(null)
  const [time, setTime] = useState<TimeOfDay | null>(null)
  const [served, setServed] = useState<string | null>(null)
  const resultRef = useRef<HTMLDivElement | null>(null)

  const ready = mood !== null && time !== null
  const dish = served ? dishes.find((d) => d.id === served) : undefined

  const serve = () => {
    if (!mood || !time) return
    const id = pickerMap[mood][time]
    setServed(id)
    requestAnimationFrame(() => burstConfetti(resultRef.current))
  }

  return (
    <section id="food" className="bg-forest py-20 text-cream md:py-28">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="max-w-2xl" data-aos="fade-up">
          <Sticker tone="orange">
            <Soup size={14} /> Food
          </Sticker>
          <h2 className="mt-4 font-display text-4xl font-bold md:text-5xl">
            Eat like the Orange City
          </h2>
          <p className="mt-4 text-lg text-cream/75">
            Nagpur food is not polite. It's fiery, sweet, comforting — and always worth a second
            plate.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {dishes.map((d, i) => (
            <article
              key={d.id}
              data-aos="fade-up"
              style={{ animationDelay: `${(i % 3) * 90}ms` }}
              className="group flex flex-col overflow-hidden rounded-card bg-cream text-ink shadow-soft transition duration-300 hover:-translate-y-2 hover:shadow-lift"
            >
              <div className="relative h-44 overflow-hidden bg-orange-pale">
                <Img
                  src={d.img}
                  alt={d.alt}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <Sticker
                  tone={d.heat === 'Fire' ? 'orange' : 'cream'}
                  className="absolute left-3 top-3 -rotate-2"
                >
                  {d.heat}
                </Sticker>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-xl font-bold text-forest">{d.name}</h3>
                  <span className="flex gap-0.5 text-orange-deep" aria-label={`Heat: ${d.heat}`}>
                    {Array.from({ length: heatFlames[d.heat] }, (_, f) => (
                      <Flame key={f} size={16} fill="currentColor" />
                    ))}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-ink/75">{d.desc}</p>
              </div>
            </article>
          ))}
        </div>

        <div
          data-aos="zoom"
          className="mx-auto mt-12 max-w-3xl rounded-card bg-forest-dark p-6 shadow-lift md:p-10"
        >
          <h3 className="text-center font-display text-3xl font-bold">What should I eat?</h3>
          <p className="mt-2 text-center text-sm text-cream/70">
            Two taps. Zero regrets.
          </p>

          <div className="mt-7 space-y-5">
            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-widest text-orange">
                My mood
              </p>
              <div className="flex flex-wrap gap-2.5">
                {moods.map((m) => (
                  <button
                    key={m.key}
                    type="button"
                    onClick={() => setMood(m.key)}
                    aria-pressed={mood === m.key}
                    className={`rounded-full px-5 py-2.5 text-sm font-bold transition ${
                      mood === m.key
                        ? 'bg-orange text-cream'
                        : 'border-2 border-cream/30 text-cream hover:border-orange'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-widest text-orange">
                Time of day
              </p>
              <div className="flex flex-wrap gap-2.5">
                {times.map((t) => (
                  <button
                    key={t.key}
                    type="button"
                    onClick={() => setTime(t.key)}
                    aria-pressed={time === t.key}
                    className={`rounded-full px-5 py-2.5 text-sm font-bold transition ${
                      time === t.key
                        ? 'bg-orange text-cream'
                        : 'border-2 border-cream/30 text-cream hover:border-orange'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-7 text-center">
            <button
              type="button"
              onClick={serve}
              disabled={!ready}
              className="rounded-full bg-orange px-8 py-3.5 font-bold text-cream transition hover:-translate-y-0.5 hover:bg-orange-deep disabled:cursor-not-allowed disabled:opacity-40"
            >
              Show me my dish
            </button>
            {!ready && (
              <p className="mt-3 text-xs text-cream/60">Pick a mood and a time of day first</p>
            )}
          </div>

          {dish && (
            <div
              ref={resultRef}
              key={dish.id}
              className="animate-pop mt-7 flex flex-col items-center gap-5 rounded-card bg-cream p-5 text-ink sm:flex-row md:p-6"
            >
              <Img
                src={dish.img}
                alt={dish.alt}
                className="h-28 w-full shrink-0 rounded-2xl object-cover sm:w-32"
              />
              <div className="text-center sm:text-left">
                <Sticker tone="orange" className="-rotate-2">
                  Your match
                </Sticker>
                <h4 className="mt-2 font-display text-2xl font-bold text-forest">{dish.name}</h4>
                <p className="mt-1 text-sm leading-relaxed text-ink/75">{dish.desc}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
