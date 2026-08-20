import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function ProductShowcaseHTML() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.product-title-bg', {
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
          scrub: 1,
        },
        y: 100,
        opacity: 0,
      })

      gsap.from('.product-image-container', {
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 60%',
        },
        y: 50,
        opacity: 0,
        duration: 1,
        ease: 'power3.out'
      })

      gsap.from('.product-info-card, .pill', {
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 50%',
        },
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power2.out'
      })
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <div ref={containerRef} style={{
      position: 'relative',
      width: '100%',
      minHeight: '100vh',
      background: 'var(--color-ivory)',
      padding: '4rem',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      overflow: 'hidden',
      borderTopLeftRadius: '40px',
      borderTopRightRadius: '40px',
      zIndex: 25,
      marginTop: '-40px' 
    }}>

      {/* Huge Background Text */}
      <div className="product-title-bg" style={{
        position: 'absolute',
        top: '45%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        fontSize: '18vw',
        fontWeight: 400,
        fontFamily: 'var(--font-heading)',
        color: 'var(--color-charcoal)',
        whiteSpace: 'nowrap',
        zIndex: 5,
        letterSpacing: '-0.02em',
        lineHeight: 1
      }}>
        ASTIQUE
      </div>

      {/* Product Image */}
      <div className="product-image-container" style={{
        position: 'relative',
        zIndex: 10,
        width: '600px',
        height: '600px',
        marginTop: '6rem',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
      }}>
        <img src="/product_body_scrub_clear.png" alt="Astique Renewal Scrub" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
      </div>

      {/* Info Card */}
      <div className="product-info-card" style={{
        position: 'absolute',
        bottom: '3rem',
        left: '3rem',
        background: '#fff',
        borderRadius: '24px',
        padding: '2.5rem 2rem',
        width: '320px',
        boxShadow: '0 10px 40px rgba(0,0,0,0.08)',
        zIndex: 15,
        display: 'flex',
        flexDirection: 'column',
        gap: '0.5rem',
        border: '1px solid rgba(0,0,0,0.05)'
      }}>
        <div style={{ fontSize: '0.9rem', fontWeight: 500, fontFamily: 'var(--font-body)', color: 'var(--color-charcoal)' }}>( signature care )</div>
        <h3 style={{ fontSize: '2rem', fontWeight: 400, fontFamily: 'var(--font-heading)', lineHeight: 1.1, margin: '0.5rem 0 1rem 0', color: 'var(--color-charcoal)', textTransform: 'uppercase' }}>RENEWAL<br/>EXFOLIANT</h3>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: '2.5rem', fontWeight: 500, fontFamily: 'var(--font-body)', color: 'var(--color-charcoal)' }}>$65</span>
          <button className="interactive" style={{
            background: 'var(--color-charcoal)',
            color: 'var(--color-ivory)',
            border: 'none',
            borderRadius: '30px',
            padding: '0.8rem 1.5rem',
            fontSize: '1rem',
            cursor: 'none',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem'
          }}>
            Buy now <span>→</span>
          </button>
        </div>
      </div>

    </div>
  )
}
