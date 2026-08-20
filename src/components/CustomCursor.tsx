import { useEffect, useState } from 'react'
import gsap from 'gsap'

export default function CustomCursor() {
  const [isHovering, setIsHovering] = useState(false)

  useEffect(() => {
    const cursor = document.getElementById('custom-cursor')

    const onMouseMove = (e: MouseEvent) => {
      gsap.to(cursor, { 
        x: e.clientX, 
        y: e.clientY, 
        duration: 0.15, 
        ease: 'power2.out' 
      })
    }

    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      if (
        target.closest('.interactive') || 
        target.tagName.toLowerCase() === 'a' || 
        target.tagName.toLowerCase() === 'button'
      ) {
        setIsHovering(true)
      }
    }
    
    const onMouseOut = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      if (
        target.closest('.interactive') || 
        target.tagName.toLowerCase() === 'a' || 
        target.tagName.toLowerCase() === 'button'
      ) {
        setIsHovering(false)
      }
    }

    window.addEventListener('mousemove', onMouseMove)
    document.addEventListener('mouseover', onMouseOver)
    document.addEventListener('mouseout', onMouseOut)

    return () => {
      window.removeEventListener('mousemove', onMouseMove)
      document.removeEventListener('mouseover', onMouseOver)
      document.removeEventListener('mouseout', onMouseOut)
    }
  }, [])

  return (
    <>
      <style>
        {`
          body, a, button, .interactive {
            cursor: none !important;
          }
          @media (hover: none) and (pointer: coarse) {
            #custom-cursor {
              display: none !important;
            }
            body, a, button, .interactive {
              cursor: auto !important;
            }
          }
        `}
      </style>
      <div id="custom-cursor" style={{
        position: 'fixed', top: 0, left: 0, 
        width: '15px', height: '15px',
        backgroundColor: '#fff', 
        borderRadius: '50%',
        pointerEvents: 'none', zIndex: 9999, 
        transform: 'translate(-50%, -50%)',
        mixBlendMode: 'difference',
        scale: isHovering ? 4 : 1,
        transition: 'scale 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
      }}></div>
    </>
  )
}
