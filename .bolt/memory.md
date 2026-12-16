# Project memory

## Product intent & audience

- **NARANGI** — one-page city-guide web app for Nagpur, India ("Orange City"), positioned as a premium travel brand. Tagline: "Nagpur, one orange at a time."
- Audience: travelers and locals exploring Nagpur; sections cover Explore, Food, Plan (itinerary), Quiz, About the maker.
- Maker: Purva Bhadade, 2nd-year/3rd-semester B.Tech IT student at Priyadarshini Bhagwati College of Engineering, Nagpur (about section shows bio, copy-email button, LinkedIn link).
- Bonus feature shipped: "Tiger Spotting" mini-game in the Tadoba explore card (20s, best score saved).

## Brand personality & voice

- Playful but premium; feels like a boutique travel brand, not a template.
- Mouth-watering, short, factual copy — no invented hours, prices, stats, or fake reviews.

## Visual design & UX direction

- Strict palette: cream `#FFF8EC` (~60% bg), orange `#F28C1B` / deep orange `#D9700A` (~25%, buttons/highlights/big shapes, glow accents only — never long paragraphs), forest green `#1F4D3A` / dark green `#14352A` (~15%, text, header, footer, cards), ink `#1E2A24`.
- Type: Bricolage Grotesque (or Fraunces) bold headlines; DM Sans body.
- Large 24px rounded cards, soft shadows, sticker-style tags, hand-drawn SVG orange slices, leaves, tiger stripes as decoration; each section uses a distinct layout.
- Motion: AOS on sections, smooth scroll, scroll progress bar, count-up stats, infinite marquee of Nagpur words, floating hero orange slices, hover-lift cards, rotating text-on-circle badge; all gated behind `prefers-reduced-motion`.
- Accessibility: responsive from 360px, labels, focus rings, contrast; images have alt text and graceful fallback colors.
- Interactive patterns: filterable explore cards, mood/time food picker with confetti, drag-free itinerary builder (morning/afternoon/evening slots, user-editable budget inputs, copy plan), 5-question quiz with Local/Explorer/Tourist badges + retry.

## Decisions, constraints & rationale

- Stack: Vite + React + Tailwind, Lucide icons, `@/` path alias (per `.bolt/prompt` global instructions).
- Plan persists in localStorage with in-memory fallback; quiz best score persisted similarly.
- Real Unsplash/Pexels photos with fallbacks; content limited to true facts (no fake prices/hours/phones).
- One-pass complete-file writing, minimal unused code, full feature completion before adding scope.

## Open questions & assumptions

- Font choice between Bricolage Grotesque vs Fraunces for headlines not yet confirmed with user.
- Optional future additions (per user's "innovate" latitude): more mini-games or sections — only if fully completable.
- Contact email displayed as text with copy button; no auth or secure storage required.