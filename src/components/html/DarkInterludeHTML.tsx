import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function DarkInterludeHTML() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // This triggers the dark background transition for this section
    const st = ScrollTrigger.create({
      trigger: containerRef.current,
      start: 'top 50%',
      end: 'bottom 50%',
      onEnter: () => gsap.to('body', { backgroundColor: 'var(--color-charcoal)', color: 'var(--color-ivory)', duration: 1 }),
      onLeaveBack: () => gsap.to('body', { backgroundColor: 'var(--color-ivory)', color: 'var(--color-charcoal)', duration: 1 }),
    })
    return () => st.kill()
  }, [])

  return (
    <div ref={containerRef} style={{ height: '150vh', width: '100%', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none', mixBlendMode: 'difference' }}>
      <h2 style={{ fontSize: '7rem', color: 'var(--color-ivory)', textAlign: 'center', lineHeight: 1.1 }}>
        ENHANCE.<br />
        <span style={{ fontStyle: 'italic', color: 'var(--color-sage)' }}>DON'T TRANSFORM.</span>
      </h2>
    </div>
  )
}
