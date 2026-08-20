import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import SplitType from 'split-type'

gsap.registerPlugin(ScrollTrigger)

export default function Philosophy() {
  const containerRef = useRef<HTMLDivElement>(null)
  const textRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    if (!textRef.current) return
    
    // Split text into lines
    const split = new SplitType(textRef.current, { types: 'lines', lineClass: 'split-line' })
    
    // Wrap lines to hide overflow for the reveal effect
    split.lines?.forEach((line) => {
      const wrapper = document.createElement('div')
      wrapper.style.overflow = 'hidden'
      line.parentNode?.insertBefore(wrapper, line)
      wrapper.appendChild(line)
    })

    const st = ScrollTrigger.create({
      trigger: containerRef.current,
      start: 'top 60%',
      animation: gsap.from(split.lines, {
        y: '100%',
        opacity: 0,
        duration: 1.5,
        ease: 'power4.out',
        stagger: 0.2
      })
    })

    return () => {
      st.kill()
      split.revert()
    }
  }, [])

  return (
    <div ref={containerRef} style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center',
      padding: '4rem',
      background: 'var(--color-charcoal)'
    }}>
      <h2 
        ref={textRef} 
        style={{ 
          fontSize: 'clamp(3rem, 8vw, 8rem)', 
          lineHeight: 1.1, 
          textAlign: 'center',
          maxWidth: '1200px',
          color: 'var(--color-warm-white)'
        }}
      >
        Precision.<br/>
        Expertise.<br/>
        <span style={{ color: 'var(--color-sage-accent)', fontStyle: 'italic' }}>Natural Results.</span>
      </h2>
    </div>
  )
}
