import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function FinalTransformationHTML() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Reveal CTA at the very end without pinning it indefinitely
    const st = ScrollTrigger.create({
      trigger: containerRef.current,
      start: 'top 50%', // Trigger animation when top of container hits 50% of viewport
      animation: gsap.fromTo('.final-cta',
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 1, ease: 'power3.out', stagger: 0.2 }
      ),
    })
    return () => st.kill()
  }, [])

  return (
    <div ref={containerRef} style={{ height: '100vh', width: '100%', overflow: 'hidden', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: 'var(--color-ivory)', zIndex: 30, position: 'relative' }}>
      <h2 className="final-cta" style={{ fontSize: '6rem', color: 'var(--color-charcoal)', textAlign: 'center', lineHeight: 1.1, marginBottom: '4rem', opacity: 0 }}>
        YOUR JOURNEY<br />
        <span style={{ fontStyle: 'italic', color: 'var(--color-sage)' }}>STARTS HERE.</span>
      </h2>
      <button className="final-cta interactive" style={{
        padding: '1.5rem 4rem',
        background: 'var(--color-charcoal)',
        color: 'var(--color-ivory)',
        border: 'none',
        borderRadius: '40px',
        fontSize: '1rem',
        letterSpacing: '2px',
        textTransform: 'uppercase',
        cursor: 'pointer',
        opacity: 0
      }}
        onClick={() => alert("Book Consultation Modal will open here!")}>
        Book a Consultation →
      </button>
    </div>
  )
}
