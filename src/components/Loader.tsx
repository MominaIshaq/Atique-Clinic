import { useEffect, useRef } from 'react'
import gsap from 'gsap'

export default function Loader({ onComplete }: { onComplete: () => void }) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    document.body.style.overflow = 'hidden'

    const tl = gsap.timeline({
      onComplete: () => {
        document.body.style.overflow = 'auto'
        onComplete()
      }
    })

    // Elegant pulsing effect
    gsap.to('.loader-text', {
      opacity: 0.3,
      duration: 0.8,
      yoyo: true,
      repeat: 3,
      ease: 'power1.inOut'
    })

    // Minimalist exit animation
    tl.to('.loader-text', { scale: 1.05, opacity: 0, duration: 0.8, ease: 'power2.inOut', delay: 2.2 })
      .to(containerRef.current, { opacity: 0, duration: 0.8, ease: 'power2.inOut' }, '-=0.4')
      .set(containerRef.current, { display: 'none' })

  }, [onComplete])

  return (
    <div ref={containerRef} style={{
      position: 'fixed', inset: 0, zIndex: 10000,
      backgroundColor: 'var(--color-ivory)',
      display: 'flex', justifyContent: 'center', alignItems: 'center',
      pointerEvents: 'none'
    }}>
      <div className="loader-text" style={{
        fontFamily: 'var(--font-heading)', fontSize: '8vw', color: 'var(--color-charcoal)',
        letterSpacing: '15px'
      }}>
        ASTIQUE
      </div>
    </div>
  )
}
