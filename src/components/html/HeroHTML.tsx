import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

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

export default function HeroHTML() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const overlayRef = useRef<HTMLDivElement>(null)
  const imagesRef = useRef<HTMLImageElement[]>([])

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    let loadedImages = 0
    const frameData = { frame: 0 }

    const render = () => {
      if (imagesRef.current[Math.round(frameData.frame)]) {
        const img = imagesRef.current[Math.round(frameData.frame)]
        if (!img.complete) return;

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

    // Preload all images
    framePaths.forEach((path, index) => {
      const img = new Image()
      img.src = path
      img.onload = () => {
        loadedImages++
        if (index === 0) render() // Render first frame when loaded
      }
      imagesRef.current[index] = img
    })

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top top',
        end: '+=4000',
        pin: true,
        scrub: 0.5,
        refreshPriority: 1
      }
    })

    tl.to(frameData, {
      frame: totalFrames - 1,
      snap: "frame",
      ease: "none",
      onUpdate: render,
      duration: 1
    })
      // Fade out canvas slightly at the end to transition if needed
      .to(canvasRef.current, { opacity: 0, duration: 0.1 }, "-=0.1")
      .to(overlayRef.current, { opacity: 0, duration: 0.1 }, "-=0.1")

    // Animate typography on load
    gsap.fromTo('.hero-text',
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 1.5, ease: 'power3.out', stagger: 0.2, delay: 0.5 }
    )

    return () => {
      window.removeEventListener('resize', setCanvasSize)
      tl.kill()
    }
  }, [])

  return (
    <div ref={containerRef} style={{ position: 'relative', width: '100%', height: '100vh', overflow: 'hidden', zIndex: 10 }}>
      {/* 2D Canvas for image sequence overlay */}
      <canvas
        ref={canvasRef}
        style={{
          position: 'absolute', top: 0, left: 0, width: '100%', height: '100vh',
          objectFit: 'cover', zIndex: 1
        }}
      />

      {/* HTML Content Overlay */}
      <div ref={overlayRef} style={{ position: 'absolute', inset: 0, zIndex: 5, pointerEvents: 'none' }}>
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22 opacity=%220.08%22/%3E%3C/svg%3E")',
          mixBlendMode: 'overlay',
          zIndex: 2
        }}></div>

        {/* Subtle dark gradient overlay to ensure text contrast against the 3D scene */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(to bottom, rgba(23,23,21,0.4) 0%, rgba(23,23,21,0.1) 40%, rgba(23,23,21,0.1) 60%, rgba(23,23,21,0.8) 100%)',
          zIndex: 3
        }}></div>

        <div style={{
          position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
          textAlign: 'center', color: 'var(--color-ivory)', zIndex: 4
        }}>
          <h1 className="hero-text" style={{ fontSize: '7rem', letterSpacing: '4px', marginBottom: '1rem' }}>
            ASTIQUE
          </h1>
          <p className="hero-text" style={{ fontSize: '1rem', letterSpacing: '8px', textTransform: 'uppercase' }}>
            The Aesthetic Clinic
          </p>
          <p className="hero-text" style={{ marginTop: '2rem', fontSize: '0.8rem', opacity: 0.6, letterSpacing: '2px' }}>
            The Best Version of Yourself.
          </p>
        </div>

        <div className="hero-text" style={{
          position: 'absolute', bottom: '10%', left: '50%', transform: 'translateX(-50%)',
          color: 'var(--color-ivory)', fontSize: '0.8rem', letterSpacing: '2px', zIndex: 4
        }}>
          SCROLL TO ENTER
        </div>
      </div>
    </div>
  )
}
