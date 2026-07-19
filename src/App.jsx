import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Roadmap from './components/Roadmap'
import Contact from './components/Contact'
import GridBackground from './components/GridBackground'
import { ScrollProgress, ScrollToTop } from './components/ScrollUI'

export default function App() {
  return (
    <div className="relative min-h-screen bg-black text-white overflow-x-hidden">
      <GridBackground />
      <ScrollProgress />
      <Navbar />

      <main className="relative z-10">
        <Hero />

        <div className="relative">
          <div className="absolute left-[29px] sm:left-[33px] lg:left-[calc(50%-530px+29px)] top-0 bottom-0 w-px bg-white/[0.06]" />

          <About />
          <Skills />
          <Projects />
          <Roadmap />
          <Contact />
        </div>
      </main>

      <ScrollToTop />
    </div>
  )
}
