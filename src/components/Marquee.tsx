import { marqueeWords } from '../data'
import { OrangeSlice } from './Decor'

export default function Marquee() {
  return (
    <div
      className="-rotate-1 overflow-hidden border-y-4 border-orange bg-forest py-4"
      aria-hidden="true"
    >
      <div className="flex w-max animate-marquee">
        {[0, 1].map((dup) => (
          <div key={dup} className="flex items-center">
            {marqueeWords.map((w) => (
              <span key={`${dup}-${w}`} className="flex items-center">
                <span className="whitespace-nowrap px-6 font-display text-xl font-semibold text-cream md:text-2xl">
                  {w}
                </span>
                <OrangeSlice className="h-5 w-5 shrink-0" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
