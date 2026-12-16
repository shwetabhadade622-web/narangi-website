const memoryStore: Record<string, string> = {}

export function loadJSON<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key) ?? memoryStore[key] ?? null
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

export function saveJSON(key: string, value: unknown) {
  const raw = JSON.stringify(value)
  try {
    window.localStorage.setItem(key, raw)
  } catch {
    memoryStore[key] = raw
  }
}

export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    try {
      const ta = document.createElement('textarea')
      ta.value = text
      ta.style.position = 'fixed'
      ta.style.opacity = '0'
      document.body.appendChild(ta)
      ta.select()
      const ok = document.execCommand('copy')
      ta.remove()
      return ok
    } catch {
      return false
    }
  }
}

export function burstConfetti(origin?: HTMLElement | null) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const rect = origin?.getBoundingClientRect()
  const x = rect ? rect.left + rect.width / 2 : window.innerWidth / 2
  const y = rect ? rect.top + rect.height / 2 : window.innerHeight / 2.5
  const colors = ['#F28C1B', '#D9700A', '#1F4D3A', '#2C6B52', '#FCE6C8']
  for (let i = 0; i < 32; i++) {
    const p = document.createElement('div')
    p.style.cssText = `position:fixed;left:${x}px;top:${y}px;width:9px;height:${
      i % 3 === 0 ? 9 : 14
    }px;border-radius:${i % 3 === 0 ? '50%' : '3px'};background:${
      colors[i % colors.length]
    };pointer-events:none;z-index:9999;`
    document.body.appendChild(p)
    const angle = Math.random() * Math.PI * 2
    const dist = 70 + Math.random() * 130
    const dx = Math.cos(angle) * dist
    const dy = Math.sin(angle) * dist - 60
    p.animate(
      [
        { transform: 'translate(0,0) rotate(0deg)', opacity: 1 },
        {
          transform: `translate(${dx}px, ${dy + 160}px) rotate(${360 + Math.random() * 360}deg)`,
          opacity: 0,
        },
      ],
      { duration: 900 + Math.random() * 500, easing: 'cubic-bezier(.15,.6,.4,1)' },
    ).onfinish = () => p.remove()
  }
}

export function requestAddPlace(id: string) {
  window.dispatchEvent(new CustomEvent('narangi:add-place', { detail: id }))
}
