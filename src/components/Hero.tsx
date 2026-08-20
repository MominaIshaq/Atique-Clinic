import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const frameCounts = [
  { folder: "md1", count: 294 },
  { folder: "md2", count: 272 },
  { folder: "md3", count: 272 },
  { folder: "md4", count: 277 },
  { folder: "md5", count: 272 },
];
const totalFrames = frameCounts.reduce((acc, curr) => acc + curr.count, 0);

function pad(num: number, size: number): string {
  let s = num + "";
  while (s.length < size) s = "0" + s;
  return s;
}

const framePaths: string[] = [];
for (const group of frameCounts) {
  for (let i = 1; i <= group.count; i++) {
    framePaths.push(`/${group.folder}/ezgif-frame-${pad(i, 3)}.jpg`);
  }
}

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const imagesRef = useRef<HTMLImageElement[]>([])
  
  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    let loadedImages = 0
    const frameData = { frame: 0 }

    const render = () => {
      if (imagesRef.current[frameData.frame]) {
        const img = imagesRef.current[frameData.frame]
        
        const hRatio = canvas.width / img.width
        const vRatio = canvas.height / img.height
        const ratio = Math.max(hRatio, vRatio)
        const centerShift_x = (canvas.width - img.width * ratio) / 2
        const centerShift_y = (canvas.height - img.height * ratio) / 2
        
        ctx.clearRect(0, 0, canvas.width, canvas.height)
        ctx.drawImage(
          img,
          0, 0, img.width, img.height,
          centerShift_x, centerShift_y, img.width * ratio, img.height * ratio
        )
      }
    }

    const setCanvasSize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
      render()
    }
    
    setCanvasSize()
    window.addEventListener('resize', setCanvasSize)

    // Preload initially 50 images to avoid waiting for 1387 images before playing
    framePaths.forEach((path, index) => {
      const img = new Image()
      img.src = path
      img.onload = () => {
        loadedImages++
        if (index === 0) render()
      }
      imagesRef.current[index] = img
    })

    const st = ScrollTrigger.create({
      trigger: containerRef.current,
      start: 'top top',
      end: '+=4000',
      pin: true,
      scrub: 1.5,
      animation: gsap.to(frameData, {
        frame: totalFrames - 1,
        snap: "frame",
        ease: "none",
        onUpdate: render
      })
    })
    
    // Animate typography
    gsap.fromTo('.hero-text', 
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 1.5, ease: 'power3.out', stagger: 0.2, delay: 0.5 }
    )

    return () => {
      window.removeEventListener('resize', setCanvasSize)
      st.kill()
    }
  }, [])

  return (
    <div ref={containerRef} style={{ position: 'relative', width: '100%', height: '100vh', overflow: 'hidden' }}>
      <canvas 
        ref={canvasRef} 
        style={{ 
          position: 'absolute', 
          top: 0, 
          left: 0, 
          width: '100vw', 
          height: '100vh', 
          objectFit: 'cover',
          opacity: 0.8 // slight dim for text readability
        }} 
      />
      
      {/* Noise grain overlay */}
      <div style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22 opacity=%220.08%22/%3E%3C/svg%3E")',
        pointerEvents: 'none',
        zIndex: 10
      }}></div>

      <nav style={{
        position: 'absolute',
        top: 0, width: '100%', padding: '2rem 4rem',
        display: 'flex', justifyContent: 'space-between', zIndex: 20,
        mixBlendMode: 'difference'
      }}>
        <div className="hero-text" style={{ fontSize: '1.2rem', letterSpacing: '2px', fontWeight: 500 }}>AURA CLINIC</div>
        <div className="hero-text" style={{ fontSize: '1rem', display: 'flex', gap: '2rem' }}>
          <a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>Philosophy</a>
          <a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>Treatments</a>
          <a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>Consultation</a>
        </div>
      </nav>

      <div style={{
        position: 'absolute',
        bottom: '15%',
        left: '10%',
        zIndex: 20,
        maxWidth: '600px'
      }}>
        <h1 className="hero-text" style={{ fontSize: '5rem', lineHeight: 1.1, marginBottom: '1.5rem', mixBlendMode: 'difference' }}>
          A New Standard<br/>in Aesthetic Care
        </h1>
        <p className="hero-text" style={{ fontSize: '1.2rem', opacity: 0.8, marginBottom: '2rem', mixBlendMode: 'difference' }}>
          Pioneering treatments blending science, technology, and art to reveal your natural beauty.
        </p>
        <button className="hero-text" style={{
          padding: '1rem 2.5rem',
          background: 'var(--color-warm-white)',
          color: 'var(--color-charcoal)',
          border: 'none',
          borderRadius: '30px',
          fontSize: '1rem',
          cursor: 'pointer',
          fontFamily: 'var(--font-body)',
          fontWeight: 500,
          transition: 'transform 0.3s ease'
        }} onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'} onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}>
          Discover the Clinic
        </button>
      </div>
    </div>
  )
}
