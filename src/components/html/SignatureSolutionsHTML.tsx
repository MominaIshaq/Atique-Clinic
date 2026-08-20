import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const solutions = [
  { id: 1, title: 'Laser & RF Treatments', image: '/laser_rf_treatment.jpg', height: '250px' },
  { id: 2, title: 'Skin Brightening', image: '/skin_brightening.jpg', height: '320px' },
  { id: 3, title: 'Acne & Blemish Control', image: '/acne_control.jpg', height: '400px' },
  { id: 4, title: 'Hydration Therapy', image: '/hydration_therapy.jpg', height: '320px' },
  { id: 5, title: 'Pigmentation Correction', image: '/pigmentation_correction.jpg', height: '250px' },
]

export default function SignatureSolutionsHTML() {
  const containerRef = useRef<HTMLDivElement>(null)
  const scrollContainerRef = useRef<HTMLDivElement>(null)

  const handleScroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = 350; // Approximate card width + gap
      scrollContainerRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      })
    }
  }

  useEffect(() => {
    const cards = document.querySelectorAll('.solution-card')
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 70%',
      }
    })

    tl.fromTo('.solutions-header',
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 1, ease: 'power3.out' }
    )
      .fromTo(cards,
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.15, ease: 'power3.out' },
        "-=0.5"
      )

    return () => tl.kill()
  }, [])

  return (
    <div ref={containerRef} style={{
      width: '100%',
      padding: '10rem 2rem 6rem',
      background: 'var(--color-ivory)',
      color: 'var(--color-charcoal)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      position: 'relative',
      zIndex: 20
    }}>

      <div className="solutions-header" style={{ textAlign: 'center', maxWidth: '800px', marginBottom: '5rem' }}>
        <h2 style={{ fontSize: '3.5rem', fontFamily: 'var(--font-heading)', marginBottom: '1.5rem', fontWeight: 300 }}>
          Our Signature <span style={{ fontStyle: 'italic', color: 'var(--color-sage)' }}>Skin Solutions</span>
        </h2>
        <p style={{ fontSize: '1.1rem', lineHeight: 1.6, opacity: 0.8 }}>
          Personalized, high-performance treatments designed to address your unique skin needs powered by expert care and advanced technology.
        </p>
      </div>

      <div ref={scrollContainerRef} style={{
        display: 'flex',
        alignItems: 'center',
        gap: '1.5rem',
        width: '100%',
        maxWidth: '1200px',
        overflowX: 'auto',
        scrollSnapType: 'x mandatory',
        scrollbarWidth: 'none',
        msOverflowStyle: 'none',
        padding: '1rem',
      }}>
        {solutions.map((item) => (
          <div key={item.id} className="solution-card interactive" style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
            gap: '1rem',
            flex: '0 0 auto',
            width: '280px', // Fixed width for scrollable carousel
            scrollSnapAlign: 'start',
            position: 'relative',
            cursor: 'none'
          }}>
            <div style={{
              width: '100%',
              height: item.height,
              borderRadius: '20px',
              overflow: 'hidden',
              position: 'relative',
              background: '#e0e0e0'
            }}
              className="group"
              onMouseEnter={(e) => {
                const hoverEl = e.currentTarget.querySelector('.hover-cta') as HTMLElement
                if (hoverEl) gsap.to(hoverEl, { scale: 1, opacity: 1, duration: 0.3, ease: 'back.out(1.5)' })
              }}
              onMouseLeave={(e) => {
                const hoverEl = e.currentTarget.querySelector('.hover-cta') as HTMLElement
                if (hoverEl) gsap.to(hoverEl, { scale: 0.5, opacity: 0, duration: 0.3, ease: 'power2.in' })
              }}>
              <img
                src={item.image}
                alt={item.title}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  transition: 'transform 0.5s ease'
                }}
                onMouseEnter={(e) => { e.currentTarget.style.transform = 'scale(1.05)' }}
                onMouseLeave={(e) => { e.currentTarget.style.transform = 'scale(1)' }}
              />

              <div className="hover-cta interactive" onClick={() => alert("Book Consultation Modal")} style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%) scale(0.5)',
                opacity: 0,
                width: '120px',
                height: '120px',
                background: 'var(--color-charcoal)', // Updated to theme color
                borderRadius: '50%',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                color: 'var(--color-ivory)', // Updated to theme color
                fontWeight: '500', // Made slightly less bold for a more elegant look
                fontSize: '0.9rem',
                textAlign: 'center',
                pointerEvents: 'auto',
                cursor: 'pointer',
                boxShadow: '0 4px 15px rgba(0,0,0,0.2)'
              }}>
                Book an<br />Appointment<br />→
              </div>
            </div>
            <h4 style={{ fontSize: '1rem', fontWeight: 600, fontFamily: 'var(--font-heading)' }}>{item.title}</h4>
          </div>
        ))}
      </div>

      {/* Small arrows at the bottom */}
      <div style={{ display: 'flex', gap: '1rem', marginTop: '4rem' }}>
        <button onClick={() => handleScroll('left')} className="interactive" style={{ width: '40px', height: '40px', borderRadius: '50%', border: '1px solid var(--color-charcoal)', background: 'transparent', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>←</button>
        <button onClick={() => handleScroll('right')} className="interactive" style={{ width: '40px', height: '40px', borderRadius: '50%', border: 'none', background: 'var(--color-charcoal)', color: 'var(--color-ivory)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>→</button>
      </div>

    </div>
  )
}
