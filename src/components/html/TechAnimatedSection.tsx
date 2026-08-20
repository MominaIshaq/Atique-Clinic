import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function TechAnimatedSection() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 20%',
          end: '+=100%',
          scrub: 1,
        }
      })

      // Animate the floating card
      tl.from('.floating-card', {
        opacity: 0,
        y: 100,
        scale: 0.9,
        duration: 1,
      })

      // Animate the pill buttons
      tl.from('.pill-button', {
        opacity: 0,
        y: 20,
        stagger: 0.2,
        duration: 0.5,
      }, "-=0.5")
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <div ref={containerRef} style={{ position: 'relative', width: '100%', overflow: 'hidden', minHeight: '150vh', padding: '4rem', zIndex: 30 }}>
      {/* Background container for the robotic arm (using the TechnologyScene canvas behind this) */}
      <div style={{ position: 'sticky', top: '10%', height: '80vh', width: '100%', borderRadius: '24px', overflow: 'hidden', border: '1px solid var(--color-border)' }}>

        {/* Placeholder for the background video/3D if not using the main canvas */}
        <div style={{ position: 'absolute', inset: 0, background: 'var(--color-stone)', opacity: 0.5, zIndex: -1 }}></div>

        <div style={{ position: 'absolute', top: '2rem', right: '2rem', display: 'flex', gap: '1rem' }}>
          <button className="pill-button" style={{ padding: '0.8rem 1.5rem', borderRadius: '30px', border: 'none', background: 'var(--color-ivory)', color: 'var(--color-charcoal)', fontSize: '0.8rem', letterSpacing: '1px', textTransform: 'uppercase', cursor: 'none' }}>
            GET THE APP
          </button>
          <button className="pill-button" style={{ padding: '0.8rem 1.5rem', borderRadius: '30px', border: 'none', background: 'var(--color-ivory)', color: 'var(--color-charcoal)', fontSize: '0.8rem', letterSpacing: '1px', textTransform: 'uppercase', cursor: 'none' }}>
            MAKE AN APPOINTMENT
          </button>
        </div>

        <div style={{ position: 'absolute', bottom: '20%', left: '4rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <button className="pill-button" style={{ padding: '0.8rem 1.5rem', borderRadius: '30px', border: 'none', background: 'var(--color-ivory)', color: 'var(--color-charcoal)', fontSize: '0.8rem', letterSpacing: '1px', textTransform: 'uppercase', cursor: 'none' }}>
              MAKE THE WHOLE BODY CHECK-UP
            </button>
            <button className="pill-button" style={{ padding: '0.8rem 1.5rem', borderRadius: '30px', border: 'none', background: 'var(--color-ivory)', color: 'var(--color-charcoal)', fontSize: '0.8rem', letterSpacing: '1px', textTransform: 'uppercase', cursor: 'none' }}>
              PROTECT YOUR HEALTH
            </button>
          </div>
          <h2 style={{ fontSize: '3rem', color: 'var(--color-charcoal)', lineHeight: 1.2, marginTop: '2rem' }}>
            Your Source for<br />Knowledge and Insights
          </h2>
        </div>

        {/* Floating Glassmorphism Card */}
        <div className="floating-card" style={{
          position: 'absolute',
          bottom: '15%',
          right: '15%',
          width: '350px',
          background: 'rgba(255, 255, 255, 0.4)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          borderRadius: '24px',
          padding: '2rem',
          border: '1px solid rgba(255, 255, 255, 0.5)',
          boxShadow: '0 20px 40px rgba(0,0,0,0.05)',
          color: 'var(--color-charcoal)'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
            <div>
              <p style={{ fontSize: '0.8rem', opacity: 0.6, marginBottom: '0.5rem' }}>Heartrate</p>
              <h3 style={{ fontSize: '1.5rem', margin: 0, fontFamily: 'var(--font-body)', fontWeight: 500 }}>Average rate</h3>
            </div>
            <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'rgba(255,255,255,0.8)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ fontSize: '1rem' }}>...</span>
            </div>
          </div>
          <p style={{ fontSize: '0.8rem', opacity: 0.7, lineHeight: 1.5, marginBottom: '2rem', maxWidth: '200px' }}>
            The cause of heart palpitations is hereditary tachycardia.
          </p>

          {/* Heartbeat Chart Placeholder */}
          <div style={{ height: '80px', width: '100%', position: 'relative', marginBottom: '1rem' }}>
            <svg viewBox="0 0 200 80" style={{ width: '100%', height: '100%', overflow: 'visible' }}>
              <path d="M 0 40 L 100 40 L 110 20 L 120 70 L 130 10 L 140 60 L 150 40 L 200 40" fill="none" stroke="rgba(0,0,0,0.1)" strokeWidth="2" />
              <path d="M 120 70 L 130 10 L 140 60 L 150 40 L 180 40 L 185 20 L 200 20" fill="none" stroke="var(--color-charcoal)" strokeWidth="2" />
              <circle cx="185" cy="20" r="4" fill="var(--color-sage)" />
            </svg>
            <div style={{ position: 'absolute', top: 0, right: 0, fontSize: '0.7rem', color: 'var(--color-sage)' }}>Peak</div>
          </div>

          <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem' }}>
            <span style={{ fontSize: '3.5rem', fontWeight: 300, lineHeight: 1 }}>91</span>
            <span style={{ fontSize: '1rem', opacity: 0.6 }}>bpm</span>
          </div>
        </div>
      </div>
    </div>
  )
}
