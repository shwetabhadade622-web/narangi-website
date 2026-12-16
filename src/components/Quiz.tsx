import { useRef, useState } from 'react'
import { Check, HelpCircle, RotateCcw, X } from 'lucide-react'
import { quiz } from '../data'
import { burstConfetti } from '../utils'
import { OrangeSlice, Sticker } from './Decor'

function badgeFor(score: number): { title: string; sub: string } {
  if (score === 5)
    return { title: 'Certified Local', sub: 'You ARE Nagpur. Have some barfi on us.' }
  if (score >= 3)
    return { title: 'Nagpur Explorer', sub: 'Almost one of us — one more poha and you are in.' }
  return { title: 'Happy Tourist', sub: 'Great start! The Orange City loves a curious visitor.' }
}

export default function Quiz() {
  const [step, setStep] = useState(0)
  const [score, setScore] = useState(0)
  const [picked, setPicked] = useState<number | null>(null)
  const [done, setDone] = useState(false)
  const cardRef = useRef<HTMLDivElement | null>(null)

  const q = quiz[step]

  const pick = (i: number) => {
    if (picked !== null) return
    setPicked(i)
    const correct = i === q.answer
    if (correct) setScore((s) => s + 1)
    window.setTimeout(() => {
      if (step === quiz.length - 1) {
        setDone(true)
        if (correct && score + 1 >= 3)
          requestAnimationFrame(() => burstConfetti(cardRef.current))
      } else {
        setStep((s) => s + 1)
        setPicked(null)
      }
    }, 1100)
  }

  const retry = () => {
    setStep(0)
    setScore(0)
    setPicked(null)
    setDone(false)
  }

  return (
    <section id="quiz" className="bg-forest-pale py-20 md:py-28">
      <div className="mx-auto max-w-2xl px-4 md:px-6">
        <div className="text-center" data-aos="fade-up">
          <Sticker tone="orange">
            <HelpCircle size={14} /> Quiz
          </Sticker>
          <h2 className="mt-4 font-display text-4xl font-bold text-forest md:text-5xl">
            How Nagpur are you?
          </h2>
          <p className="mt-3 text-lg text-ink/70">
            Five questions. All true. No googling (we'll know).
          </p>
        </div>

        <div
          ref={cardRef}
          data-aos="zoom"
          style={{ animationDelay: '150ms' }}
          className="mt-10 rounded-card bg-forest p-6 text-cream shadow-lift md:p-10"
        >
          {!done ? (
            <>
              <div className="flex items-center justify-between text-sm font-bold text-cream/70">
                <span>
                  Question {step + 1} of {quiz.length}
                </span>
                <span className="flex gap-1.5" aria-label={`Score so far: ${score}`}>
                  {quiz.map((_, i) => (
                    <span
                      key={i}
                      className={`h-2.5 w-2.5 rounded-full ${
                        i < step ? 'bg-orange' : i === step ? 'bg-orange/60' : 'bg-cream/25'
                      }`}
                    />
                  ))}
                </span>
              </div>

              <h3 key={step} className="animate-pop mt-5 font-display text-2xl font-bold leading-snug">
                {q.q}
              </h3>

              <div className="mt-6 grid gap-3">
                {q.options.map((opt, i) => {
                  const isCorrect = picked !== null && i === q.answer
                  const isWrongPick = picked === i && i !== q.answer
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => pick(i)}
                      disabled={picked !== null}
                      className={`flex items-center justify-between gap-3 rounded-2xl border-2 px-5 py-3.5 text-left font-semibold transition ${
                        isCorrect
                          ? 'border-orange bg-forest-mid text-cream'
                          : isWrongPick
                            ? 'border-chili bg-chili text-cream'
                            : picked === null
                              ? 'border-cream/25 text-cream/90 hover:-translate-y-0.5 hover:border-orange'
                              : 'border-cream/15 text-cream/50'
                      }`}
                    >
                      {opt}
                      {isCorrect && <Check size={20} className="shrink-0 text-orange" />}
                      {isWrongPick && <X size={20} className="shrink-0" />}
                    </button>
                  )
                })}
              </div>
            </>
          ) : (
            <div className="animate-pop py-4 text-center">
              <OrangeSlice className="mx-auto h-20 w-20 animate-floaty" />
              <p className="mt-4 text-sm font-bold uppercase tracking-widest text-orange">
                You scored {score} / {quiz.length}
              </p>
              <h3 className="mt-2 font-display text-4xl font-bold">{badgeFor(score).title}</h3>
              <p className="mt-2 text-cream/75">{badgeFor(score).sub}</p>
              <button
                type="button"
                onClick={retry}
                className="mt-7 inline-flex items-center gap-2 rounded-full bg-orange px-7 py-3 font-bold text-cream transition hover:-translate-y-0.5 hover:bg-orange-deep"
              >
                <RotateCcw size={18} /> Try again
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
