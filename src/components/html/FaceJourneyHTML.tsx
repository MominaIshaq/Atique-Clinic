import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import FaceScene from '../scenes/FaceScene'

gsap.registerPlugin(ScrollTrigger)

export default function FaceJourneyHTML() {
  const containerRef = useRef<HTMLDivElement>(null)
  const text1Ref = useRef<HTMLDivElement>(null)
  const text2Ref = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLDivElement>(null)
  const progressRef = useRef({ value: 0 })

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: '+=400%', // Longer pin for complex cinematic flow
          pin: true,
          scrub: 1,
          refreshPriority: 2
        }
      })

      // We have a 0 to 1 progress for the 3D scene
      tl.to(progressRef.current, {
        value: 1,
        duration: 4,
        ease: 'none'
      }, 0)

      // Canvas fades in early
      tl.from(canvasRef.current, { opacity: 0, duration: 0.5 }, 0)

      // First Text: THE ART OF
      tl.from(text1Ref.current, { opacity: 0, y: 30, duration: 0.5 }, 0.5)
      tl.to(text1Ref.current, { opacity: 0, y: -30, duration: 0.5 }, 1.5)

      // Second Text: SUBTLE ENHANCEMENT.
      tl.from(text2Ref.current, { opacity: 0, y: 30, duration: 0.5 }, 2)
      tl.to(text2Ref.current, { opacity: 0, scale: 1.1, duration: 0.5 }, 3)

      // Canvas fades out at the very end to transition to the skin scene
      tl.to(canvasRef.current, { opacity: 0, duration: 0.5 }, 3.5)

    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <div ref={containerRef} style={{ height: '100vh', position: 'relative', overflow: 'hidden', background: 'var(--color-ivory)' }}>
      {/* Isolated Canvas for Face */}
      <div ref={canvasRef} style={{ position: 'absolute', inset: 0, zIndex: 1 }}>
        <FaceScene progressRef={progressRef} />
      </div>

      {/* Narrative Typography Layer */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 2, pointerEvents: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}>
        <div ref={text1Ref} style={{
          position: 'absolute',
          textAlign: 'center',
          color: 'var(--color-sage)',
        }}>
          <h2 style={{ fontSize: '1.5rem', letterSpacing: '8px', fontWeight: 400 }}>03 / FACIAL</h2>
        </div>

        <div ref={text2Ref} style={{
          position: 'absolute',
          textAlign: 'center',
          color: 'var(--color-charcoal)',
        }}>
          <h2 style={{ fontSize: 'clamp(3rem, 6vw, 5rem)', letterSpacing: '4px', lineHeight: 1.1, fontWeight: 300 }}>
            THE ART OF<br />SUBTLE ENHANCEMENT.
          </h2>
        </div>
      </div>
    </div>
  )
}
