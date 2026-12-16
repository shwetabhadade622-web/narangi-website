import { useReveal } from './hooks'
import Header from './components/Header'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import Explore from './components/Explore'
import Food from './components/Food'
import Plan from './components/Plan'
import Quiz from './components/Quiz'
import About from './components/About'
import Footer from './components/Footer'

export default function App() {
  useReveal()

  return (
    <div className="min-h-screen overflow-x-hidden bg-cream font-body text-ink">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-orange focus:px-5 focus:py-2.5 focus:font-bold focus:text-cream"
      >
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Marquee />
        <Explore />
        <Food />
        <Plan />
        <Quiz />
        <About />
      </main>
      <Footer />
    </div>
  )
}
