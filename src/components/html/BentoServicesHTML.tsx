import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function BentoServicesHTML() {
  const containerRef = useRef<HTMLDivElement>(null)
  const mainImgRef = useRef<HTMLDivElement>(null)
  const support1Ref = useRef<HTMLDivElement>(null)
  const support2Ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Intro Animation Timeline
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 70%',
        }
      })

      // 1 & 2. Headline & Text reveals
      tl.fromTo('.editorial-text', 
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, stagger: 0.2, ease: 'power3.out' }
      )
      // 3. Main image softly scales
      .fromTo(mainImgRef.current,
        { scale: 1.04, opacity: 0, y: 40 },
        { scale: 1, opacity: 1, y: 0, duration: 1.5, ease: 'power2.out' },
        "-=0.8"
      )
      // 4 & 5. Supporting images reveal
      .fromTo([support1Ref.current, support2Ref.current],
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1.2, stagger: 0.2, ease: 'power3.out' },
        "-=1"
      )
      // 6. CTA appears
      .fromTo('.editorial-cta',
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 1, ease: 'power3.out' },
        "-=0.8"
      )

      // Parallax Effects
      gsap.to(mainImgRef.current, {
        y: -40,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true
        }
      })

      gsap.to(support1Ref.current, {
        y: -80,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true
        }
      })

      gsap.to(support2Ref.current, {
        y: -20,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true
        }
      })

    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <div id="services" ref={containerRef} style={{
      width: '100%',
      padding: '8rem 2rem',
      background: 'var(--color-ivory)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      position: 'relative',
      zIndex: 20,
      overflow: 'hidden'
    }}>
      
      {/* Header Section */}
      <div style={{ textAlign: 'center', maxWidth: '800px', marginBottom: '4rem' }}>
        <p className="editorial-text" style={{ 
          fontFamily: 'var(--font-body)', 
          fontSize: '0.8rem', 
          letterSpacing: '3px', 
          textTransform: 'uppercase', 
          color: 'var(--color-sage)',
          marginBottom: '1.5rem'
        }}>
          Astique Experience
        </p>
        <h2 className="editorial-text" style={{ 
          fontSize: 'clamp(3rem, 5vw, 4.5rem)', 
          fontFamily: 'var(--font-heading)', 
          color: 'var(--color-charcoal)',
          lineHeight: 1.1,
          marginBottom: '1.5rem',
          fontWeight: 300
        }}>
          YOUR SKIN,<br/>OUR EXPERTISE.
        </h2>
        <p className="editorial-text" style={{ 
          fontSize: '1.1rem', 
          color: 'var(--color-muted)',
          maxWidth: '500px',
          margin: '0 auto',
          lineHeight: 1.6
        }}>
          Thoughtful aesthetic treatments designed around your skin, your features and your goals.
        </p>
      </div>

      {/* Editorial Image Composition */}
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        width: '100%',
        maxWidth: '1200px',
        gap: '2rem'
      }}>
        
        {/* Main Image */}
        <div ref={mainImgRef} className="interactive" style={{
          width: '100%',
          maxWidth: '900px',
          height: '60vh',
          minHeight: '400px',
          borderRadius: '16px',
          overflow: 'hidden',
          position: 'relative',
          cursor: 'none'
        }}>
          <img src="/laser_rf_treatment.jpg" alt="Astique Main Treatment" style={{
            width: '100%', height: '100%', objectFit: 'cover'
          }} />
          {/* Subtle Interaction Button on Main Image Only */}
          <div style={{
            position: 'absolute', bottom: '2rem', right: '2rem',
            width: '50px', height: '50px', borderRadius: '50%',
            background: 'rgba(255,255,255,0.9)',
            display: 'flex', justifyContent: 'center', alignItems: 'center',
            color: 'var(--color-charcoal)', fontSize: '1.5rem',
            boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
          }}>
            <span style={{ transform: 'translateX(2px)' }}>›</span>
          </div>
        </div>

        {/* Supporting Images */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '2rem',
          width: '100%',
          maxWidth: '900px',
          marginTop: '2rem',
          flexWrap: 'wrap'
        }}>
          <div ref={support1Ref} style={{
            flex: '1 1 300px',
            height: '400px',
            borderRadius: '16px',
            overflow: 'hidden',
            marginTop: '-4rem' // Offset for asymmetric look
          }}>
            <img src="/skin_brightening.jpg" alt="Skin Brightening" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
          
          <div ref={support2Ref} style={{
            flex: '1 1 300px',
            height: '400px',
            borderRadius: '16px',
            overflow: 'hidden',
            marginTop: '2rem' // Offset opposite direction
          }}>
            <img src="/hydration_therapy.jpg" alt="Hydration Therapy" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
        </div>

      </div>

      {/* CTA */}
      <div className="editorial-cta" style={{ marginTop: '6rem' }}>
        <button className="interactive" style={{
          padding: '1.2rem 3rem',
          background: 'transparent',
          color: 'var(--color-charcoal)',
          border: '1px solid var(--color-charcoal)',
          borderRadius: '40px',
          fontSize: '0.9rem',
          letterSpacing: '2px',
          textTransform: 'uppercase',
          cursor: 'none',
          transition: 'all 0.3s ease'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = 'var(--color-charcoal)'
          e.currentTarget.style.color = 'var(--color-ivory)'
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = 'transparent'
          e.currentTarget.style.color = 'var(--color-charcoal)'
        }}
        onClick={() => alert('Navigate to All Treatments')}>
          EXPLORE TREATMENTS →
        </button>
      </div>

    </div>
  )
}
