import { useState, useRef, useEffect } from 'react'
import beforeImg from '../../before.jpg'
import afterImg from '../../after.jpg'

export default function Results() {
  const [sliderPos, setSliderPos] = useState(50)
  const containerRef = useRef<HTMLDivElement>(null)
  const [isDragging, setIsDragging] = useState(false)

  const handleMove = (e: any) => {
    if (!isDragging || !containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    const x = Math.max(0, Math.min(e.clientX - rect.left, rect.width))
    setSliderPos((x / rect.width) * 100)
  }

  useEffect(() => {
    const handleUp = () => setIsDragging(false)
    window.addEventListener('mouseup', handleUp)
    window.addEventListener('touchend', handleUp)
    return () => {
      window.removeEventListener('mouseup', handleUp)
      window.removeEventListener('touchend', handleUp)
    }
  }, [])

  return (
    <div style={{ padding: '8rem 4rem', background: 'var(--color-charcoal)' }}>
      <div style={{ maxWidth: '1000px', margin: '0 auto', textAlign: 'center' }}>
        <h2 style={{ fontSize: '4rem', marginBottom: '4rem', color: 'var(--color-warm-white)' }}>
          Undetectable <span style={{ fontStyle: 'italic', color: 'var(--color-medical-beige)' }}>Enhancement</span>
        </h2>
        
        <div 
          ref={containerRef}
          style={{ position: 'relative', width: '100%', aspectRatio: '16/9', overflow: 'hidden', borderRadius: '12px', cursor: 'ew-resize' }}
          onMouseDown={() => setIsDragging(true)}
          onTouchStart={() => setIsDragging(true)}
          onMouseMove={handleMove}
          onTouchMove={(e) => handleMove(e.touches[0])}
        >
          {/* After image (background) */}
          <div style={{ position: 'absolute', inset: 0 }}>
            <img src={afterImg} alt="After treatment" style={{ width: '100%', height: '100%', objectFit: 'cover' }} draggable="false" />
          </div>

          {/* Before image (foreground masked) */}
          <div style={{ position: 'absolute', inset: 0, width: `${sliderPos}%`, overflow: 'hidden', borderRight: '2px solid var(--color-warm-white)' }}>
            <img src={beforeImg} alt="Before treatment" style={{ width: '100vw', maxWidth: '1000px', height: '100%', objectFit: 'cover' }} draggable="false" />
          </div>
          
          <div style={{
            position: 'absolute',
            top: '50%',
            left: `${sliderPos}%`,
            transform: 'translate(-50%, -50%)',
            width: '40px',
            height: '40px',
            background: 'var(--color-warm-white)',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
            pointerEvents: 'none'
          }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--color-charcoal)" strokeWidth="2">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  )
}
