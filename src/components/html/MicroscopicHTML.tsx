import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import SplitType from 'split-type'

gsap.registerPlugin(ScrollTrigger)

export default function MicroscopicHTML() {
  const containerRef = useRef<HTMLDivElement>(null)
  const textRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    if (!textRef.current) return
    const split = new SplitType(textRef.current, { types: 'lines', lineClass: 'split-line' })
    split.lines?.forEach((line) => {
      const wrapper = document.createElement('div')
      wrapper.style.overflow = 'hidden'
      line.parentNode?.insertBefore(wrapper, line)
      wrapper.appendChild(line)
    })

    const st = ScrollTrigger.create({
      trigger: containerRef.current,
      start: 'top 50%',
      animation: gsap.from(split.lines, {
        y: '100%', opacity: 0, duration: 2, ease: 'power4.out', stagger: 0.3
      })
    })

    return () => { st.kill(); split.revert() }
  }, [])

  return (
    <div ref={containerRef} style={{ height: '200vh', width: '100%', overflow: 'hidden', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none', mixBlendMode: 'difference' }}>
      <h2 ref={textRef} style={{ fontSize: '5rem', color: 'var(--color-ivory)', textAlign: 'center', lineHeight: 1.2 }}>
        BEAUTY,<br />
        UNDERSTOOD<br />
        THROUGH SCIENCE.
      </h2>
    </div>
  )
}
