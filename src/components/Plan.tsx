import { useEffect, useRef, useState } from 'react'
import { CalendarCheck, Check, ClipboardCopy, IndianRupee, Sunrise, Sunset, Sun, Trash2 } from 'lucide-react'
import { places } from '../data'
import { copyText, loadJSON, saveJSON } from '../utils'
import { Sticker } from './Decor'

type Slot = 'morning' | 'afternoon' | 'evening'

interface PlanItem {
  id: string
  slot: Slot
  cost: number
}

const slotOrder: Slot[] = ['morning', 'afternoon', 'evening']
const slotMeta: Record<Slot, { label: string; icon: typeof Sun }> = {
  morning: { label: 'Morning', icon: Sunrise },
  afternoon: { label: 'Afternoon', icon: Sun },
  evening: { label: 'Evening', icon: Sunset },
}

const isValid = (items: PlanItem[]) =>
  items.filter(
    (i) =>
      places.some((p) => p.id === i.id) &&
      slotOrder.includes(i.slot) &&
      typeof i.cost === 'number' &&
      i.cost >= 0,
  )

export default function Plan() {
  const [items, setItems] = useState<PlanItem[]>(() => isValid(loadJSON('narangi-plan-v1', [])))
  const [slot, setSlot] = useState<Slot>('morning')
  const [copied, setCopied] = useState(false)
  const slotRef = useRef(slot)
  slotRef.current = slot

  useEffect(() => {
    saveJSON('narangi-plan-v1', items)
  }, [items])

  useEffect(() => {
    const fn = (e: Event) => {
      const id = (e as CustomEvent<string>).detail
      setItems((prev) =>
        prev.some((p) => p.id === id) ? prev : [...prev, { id, slot: slotRef.current, cost: 0 }],
      )
    }
    window.addEventListener('narangi:add-place', fn)
    return () => window.removeEventListener('narangi:add-place', fn)
  }, [])

  const add = (id: string) => {
    setItems((prev) =>
      prev.some((p) => p.id === id) ? prev : [...prev, { id, slot, cost: 0 }],
    )
  }
  const remove = (id: string) => setItems((prev) => prev.filter((p) => p.id !== id))
  const setCost = (id: string, cost: number) =>
    setItems((prev) => prev.map((p) => (p.id === id ? { ...p, cost: Math.max(0, cost) } : p)))

  const total = items.reduce((s, i) => s + (Number(i.cost) || 0), 0)
  const nameOf = (id: string) => places.find((p) => p.id === id)?.name ?? id

  const copyPlan = async () => {
    const lines = ['My Nagpur day plan - made on NARANGI', '']
    for (const s of slotOrder) {
      lines.push(`${slotMeta[s].label}:`)
      const inSlot = items.filter((i) => i.slot === s)
      if (inSlot.length === 0) lines.push('  - (free time - spontaneous poha run)')
      else inSlot.forEach((i) => lines.push(`  - ${nameOf(i.id)}`))
      lines.push('')
    }
    lines.push(`Rough budget: Rs ${total} (my own numbers)`)
    const ok = await copyText(lines.join('\n'))
    if (ok) {
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    }
  }

  return (
    <section id="plan" className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="max-w-2xl" data-aos="fade-up">
          <Sticker tone="green">
            <CalendarCheck size={14} /> Plan my day
          </Sticker>
          <h2 className="mt-4 font-display text-4xl font-bold text-forest md:text-5xl">
            Build your perfect Nagpur day
          </h2>
          <p className="mt-4 text-lg text-ink/70">
            No dragging, no spreadsheets. Pick a time slot, tap the places you want, set your own
            budget numbers — NARANGI does the rest.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-5">
          <div data-aos="fade-right" className="rounded-card bg-white p-6 shadow-soft lg:col-span-2">
            <h3 className="font-display text-xl font-bold text-forest">1. Choose a slot</h3>
            <div className="mt-3 flex gap-2.5">
              {slotOrder.map((s) => {
                const Icon = slotMeta[s].icon
                return (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSlot(s)}
                    aria-pressed={slot === s}
                    className={`flex flex-1 items-center justify-center gap-1.5 rounded-full px-3 py-2.5 text-sm font-bold transition ${
                      slot === s
                        ? 'bg-orange text-cream shadow-soft'
                        : 'border-2 border-forest/25 text-forest hover:border-forest'
                    }`}
                  >
                    <Icon size={16} /> {slotMeta[s].label}
                  </button>
                )
              })}
            </div>

            <h3 className="mt-8 font-display text-xl font-bold text-forest">
              2. Tap to add places
            </h3>
            <p className="mt-1 text-xs text-ink/60">
              They'll land in "{slotMeta[slot].label}".
            </p>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {places.map((p) => {
                const inPlan = items.some((i) => i.id === p.id)
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => add(p.id)}
                    disabled={inPlan}
                    aria-pressed={inPlan}
                    className={`rounded-full border-2 px-4 py-2 text-sm font-semibold transition ${
                      inPlan
                        ? 'cursor-default border-forest bg-forest text-cream'
                        : 'border-forest/25 text-forest hover:border-forest hover:bg-forest-pale'
                    }`}
                  >
                    {inPlan && <Check size={13} className="mr-1 inline" />}
                    {p.name}
                  </button>
                )
              })}
            </div>

            <div className="mt-8 rounded-card bg-forest p-5 text-cream">
              <p className="text-xs font-bold uppercase tracking-widest text-orange">
                Rough budget
              </p>
              <p className="mt-1 flex items-center font-display text-4xl font-bold">
                <IndianRupee size={26} strokeWidth={2.5} />
                {total.toLocaleString('en-IN')}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-cream/70">
                You type the amounts next to each stop — we just add them up. No fake prices
                here.
              </p>
            </div>

            <button
              type="button"
              onClick={copyPlan}
              disabled={items.length === 0}
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-orange py-3.5 font-bold text-cream transition hover:-translate-y-0.5 hover:bg-orange-deep disabled:cursor-not-allowed disabled:opacity-40"
            >
              {copied ? (
                <>
                  <Check size={18} /> Copied to clipboard
                </>
              ) : (
                <>
                  <ClipboardCopy size={18} /> Copy plan
                </>
              )}
            </button>
          </div>

          <div data-aos="fade-left" className="rounded-card bg-white p-6 shadow-soft lg:col-span-3">
            <h3 className="font-display text-xl font-bold text-forest">Your day, in order</h3>
            {items.length === 0 ? (
              <div className="mt-6 rounded-card border-2 border-dashed border-forest/20 p-10 text-center">
                <p className="font-display text-lg font-semibold text-forest">
                  Your day is deliciously empty
                </p>
                <p className="mt-2 text-sm text-ink/60">
                  Add a few stops from the left — or hit "Plan it" on any place above.
                </p>
              </div>
            ) : (
              <div className="mt-6 space-y-8">
                {slotOrder.map((s) => {
                  const inSlot = items.filter((i) => i.slot === s)
                  const Icon = slotMeta[s].icon
                  return (
                    <div key={s}>
                      <p className="flex items-center gap-2 font-display text-sm font-bold uppercase tracking-widest text-orange-deep">
                        <Icon size={16} /> {slotMeta[s].label}
                      </p>
                      {inSlot.length === 0 ? (
                        <p className="mt-2 rounded-xl bg-cream-dark px-4 py-3 text-sm text-ink/55">
                          Free — perfect for a snack detour
                        </p>
                      ) : (
                        <ul className="mt-2 space-y-2.5">
                          {inSlot.map((i, idx) => (
                            <li
                              key={i.id}
                              className="flex flex-wrap items-center gap-3 rounded-2xl bg-cream-dark px-4 py-3"
                            >
                              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-forest font-display text-xs font-bold text-cream">
                                {idx + 1}
                              </span>
                              <span className="flex-1 font-semibold text-forest">
                                {nameOf(i.id)}
                              </span>
                              <label className="flex items-center gap-1 text-xs font-bold text-ink/60">
                                <IndianRupee size={12} />
                                <input
                                  type="number"
                                  min={0}
                                  value={i.cost}
                                  onChange={(e) =>
                                    setCost(i.id, Math.max(0, Number(e.target.value) || 0))
                                  }
                                  aria-label={`My budget for ${nameOf(i.id)}`}
                                  className="w-20 rounded-lg border-2 border-forest/20 bg-white px-2 py-1.5 text-sm font-semibold text-ink focus:border-orange"
                                />
                              </label>
                              <button
                                type="button"
                                onClick={() => remove(i.id)}
                                aria-label={`Remove ${nameOf(i.id)} from plan`}
                                className="rounded-full p-1.5 text-ink/50 transition hover:bg-chili hover:text-cream"
                              >
                                <Trash2 size={16} />
                              </button>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
