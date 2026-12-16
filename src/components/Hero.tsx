import { Citrus, MapPin, UtensilsCrossed } from 'lucide-react'
import { useCountUp } from '../hooks'
import { Img, Leaf, OrangeSlice, RotatingBadge, Sticker } from './Decor'

function Stat({
  target,
  suffix,
  label,
  delay,
}: {
  target: number
  suffix: string
  label: string
  delay: number
}) {
  const { ref, value } = useCountUp(target)
  return (
    <div
      data-aos="fade-up"
      style={{ animationDelay: `${delay}ms` }}
      className="rounded-card bg-forest p-4 text-cream shadow-soft md:p-5"
    >
      <span ref={ref} className="font-display text-3xl font-bold text-orange md:text-4xl">
        {value}
        {suffix}
      </span>
      <p className="mt-1 text-xs leading-snug text-cream/80 md:text-sm">{label}</p>
    </div>
  )
}

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pb-20 pt-28 md:pt-36">
      <Leaf className="absolute left-[6%] top-24 h-10 w-10 rotate-45 text-forest/25" />
      <Leaf className="absolute bottom-16 right-[8%] h-14 w-14 -rotate-12 text-forest/15" />

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 md:px-6 lg:grid-cols-2">
        <div>
          <div data-aos="fade-right">
            <Sticker tone="green">
              <Citrus size={14} /> Welcome to the Orange City
            </Sticker>
          </div>

          <h1
            data-aos="fade-right"
            style={{ animationDelay: '100ms' }}
            className="mt-5 font-display text-5xl font-bold leading-[1.05] text-forest md:text-6xl lg:text-7xl"
          >
           Discover Nagpur,{' '}
            <span className="relative inline-block text-orange-deep">
              one experience
              <svg
                className="absolute -bottom-1 left-0 h-3 w-full md:-bottom-2"
                viewBox="0 0 200 12"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M2 8 Q50 2 100 7 T198 6"
                  stroke="#F28C1B"
                  strokeWidth="5"
                  fill="none"
                  strokeLinecap="round"
                />
              </svg>
            </span>{' '}
            at a time.
          </h1>

          <p
            data-aos="fade-right"
            style={{ animationDelay: '200ms' }}
            className="mt-6 max-w-md text-lg leading-relaxed text-ink/75"
          >
            Lakes that glow at sunset, tigers an afternoon away, and breakfast that deserves its
            own fan club. Your city guide to Nagpur starts here.
          </p>

          <div
            data-aos="fade-right"
            style={{ animationDelay: '300ms' }}
            className="mt-8 flex flex-wrap gap-4"
          >
            <a
              href="#plan"
              className="inline-flex items-center gap-2 rounded-full bg-orange px-7 py-3.5 font-bold text-cream shadow-soft transition hover:-translate-y-0.5 hover:bg-orange-deep hover:shadow-lift"
            >
              <MapPin size={18} /> Plan my day
            </a>
            <a
              href="#food"
              className="inline-flex items-center gap-2 rounded-full border-2 border-forest px-7 py-3 font-bold text-forest transition hover:-translate-y-0.5 hover:bg-forest hover:text-cream"
            >
              <UtensilsCrossed size={18} /> Find my food
            </a>
          </div>

          <div className="mt-10 grid max-w-lg grid-cols-3 gap-3">
            <Stat target={0} suffix="" label="km marker — Zero Mile, the centre of India" delay={0} />
            <Stat target={1} suffix="" label="orange at a time — that's how we count" delay={120} />
            <Stat target={100} suffix="%" label="home-grown love for the Tiger Capital" delay={240} />
          </div>
        </div>

        <div data-aos="zoom" className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="absolute -left-6 -top-8 z-10 h-16 w-16 animate-floaty md:h-20 md:w-20">
            <OrangeSlice className="h-full w-full" />
          </div>
          <div className="absolute -right-4 top-1/4 z-10 h-10 w-10 animate-floaty [animation-delay:-2s] md:h-14 md:w-14">
            <OrangeSlice className="h-full w-full" />
          </div>
          <Leaf className="absolute -bottom-6 right-6 z-10 h-10 w-10 rotate-45 text-forest-mid" />

          <div className="overflow-hidden rounded-card shadow-lift [transform:rotate(1.5deg)]">
            <Img
              src="https://images.pexels.com/photos/18452311/pexels-photo-18452311.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
              alt="A vibrant close-up of fresh juicy oranges"
              className="h-[380px] w-full object-cover md:h-[520px]"
            />
          </div>

          <Sticker
            tone="cream"
            className="absolute right-4 top-4 rotate-3 !text-[11px] md:text-xs"
          >
            100% Nagpur
          </Sticker>
          <RotatingBadge className="absolute -bottom-8 -left-6 h-28 w-28 md:-left-10 md:h-36 md:w-36" />
        </div>
      </div>
    </section>
  )
}
