import { useEffect, useRef, useState } from 'react'
import Lenis from '@studio-freight/lenis'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import Navigation from './components/Navigation'
import Scene3D from './components/Scene3D'
import Loader from './components/Loader'
import CustomCursor from './components/CustomCursor'
import BackToTop from './components/BackToTop'

// HTML Components (Overlay)
import HeroHTML from './components/html/HeroHTML'
import MicroscopicHTML from './components/html/MicroscopicHTML'
import TechNavHTML from './components/html/TechNavHTML'
import DarkInterludeHTML from './components/html/DarkInterludeHTML'
import DoctorsHTML from './components/html/DoctorsHTML'
import ResultsHTML from './components/html/ResultsHTML'
import BentoServicesHTML from './components/html/BentoServicesHTML'
import SignatureSolutionsHTML from './components/html/SignatureSolutionsHTML'
import ProductShowcaseHTML from './components/html/ProductShowcaseHTML'
import FinalTransformationHTML from './components/html/FinalTransformationHTML'

gsap.registerPlugin(ScrollTrigger)

function App() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const lenis = new Lenis({
      duration: 2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    })

    lenis.on('scroll', ScrollTrigger.update)

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000)
    })

    gsap.ticker.lagSmoothing(0)

    const timer = setTimeout(() => {
      ScrollTrigger.refresh()
    }, 500)

    return () => {
      clearTimeout(timer)
      lenis.destroy()
      gsap.ticker.remove((time) => lenis.raf(time * 1000))
    }
  }, [])

  return (
    <>
      <CustomCursor />
      <BackToTop />
      {loading && <Loader onComplete={() => setLoading(false)} />}

      <main ref={containerRef} style={{ position: 'relative', width: '100%', minHeight: '100vh', opacity: loading ? 0 : 1, transition: 'opacity 0.5s' }}>
        <Navigation />

        {/* Global 3D Background */}
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100vh', zIndex: 0, pointerEvents: 'none' }}>
          <Scene3D />
        </div>

        {/* HTML Overlay Layer - pointer events allowed but mostly transparent background */}
        <div style={{ position: 'relative', zIndex: 10 }}>
          <HeroHTML />

          <div id="treatments">
            <MicroscopicHTML />
          </div>

          <div id="technology">
            <TechNavHTML />
            <DarkInterludeHTML />
          </div>

          {/* White background sections */}
          <div style={{ background: 'var(--color-ivory)', position: 'relative', zIndex: 20 }}>
            <div id="services">
              <BentoServicesHTML />
              <SignatureSolutionsHTML />
            </div>
            <div id="products">
              <ProductShowcaseHTML />
            </div>
            <div id="expertise">
              <DoctorsHTML />
            </div>
            <div id="results">
              <ResultsHTML />
            </div>
          </div>

          <FinalTransformationHTML />
        </div>
      </main>
    </>
  )
}

export default App
