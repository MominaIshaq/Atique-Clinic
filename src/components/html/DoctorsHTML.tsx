import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const teamMembers = [
  {
    name: 'Dr. Elena Rostova',
    role: 'Medical Director',
    description: 'Dedicated to achieving natural, undetectable enhancements through mastering facial anatomy.',
    image: '/elena_rostova.jpg'
  },
  {
    name: 'Dr. Sarah Mitchell',
    role: 'Clinical Specialist',
    description: 'Dr. Mitchell is the visionary leader overseeing all genetic research and diagnostic initiatives.',
    image: '/sarah_mitchell.jpg'
  },
  {
    name: 'Laura Anderson',
    role: 'Patient Care Coordinator',
    description: 'Laura plays a crucial role in ensuring that clients receive the support and guidance they need.',
    image: '/laura_anderson.jpg'
  },
  {
    name: 'Dr. Emily Davis',
    role: 'Aesthetic Specialist',
    description: 'Dr. Davis is a seasoned clinical specialist who interprets aesthetic data for clients.',
    image: '/emily_davis.jpg'
  }
]

export default function DoctorsHTML() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Revert body color to ivory for this section
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: 'top 60%',
        onEnter: () => gsap.to('body', { backgroundColor: 'var(--color-ivory)', color: 'var(--color-charcoal)', duration: 1 }),
        onLeaveBack: () => gsap.to('body', { backgroundColor: 'var(--color-charcoal)', color: 'var(--color-ivory)', duration: 1 }),
      })

      // Stagger in the cards
      gsap.from('.team-card', {
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 70%',
        },
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out'
      })
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <div ref={containerRef} style={{ padding: '8rem 4rem', minHeight: '100vh', background: 'var(--color-ivory)' }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '4rem' }}>
          <h2 style={{ fontSize: '4rem', color: 'var(--color-charcoal)' }}>
            Our <span style={{ fontStyle: 'italic', color: 'var(--color-sage)' }}>Team</span>
          </h2>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <button style={{ width: '40px', height: '40px', borderRadius: '50%', border: '1px solid var(--color-border)', background: 'transparent', cursor: 'none' }}>&lt;</button>
            <button style={{ width: '40px', height: '40px', borderRadius: '50%', border: '1px solid var(--color-border)', background: 'transparent', cursor: 'none' }}>&gt;</button>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '2rem' }}>
          {teamMembers.map((member, index) => {
            const isHovered = hoveredIndex === index
            return (
              <div
                key={index}
                className="team-card interactive"
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                style={{
                  position: 'relative',
                  height: '450px',
                  borderRadius: '24px',
                  cursor: 'none',
                  perspective: '1000px'
                }}
              >
                {/* Base Card / Image Layer */}
                <div style={{
                  position: 'absolute',
                  inset: 0,
                  background: isHovered ? 'var(--color-stone)' : 'var(--color-porcelain)',
                  borderRadius: '24px',
                  padding: '2.5rem 2rem',
                  display: 'flex',
                  flexDirection: 'column',
                  transition: 'all 0.4s cubic-bezier(0.25, 1, 0.5, 1)',
                  transform: isHovered ? 'rotateY(-5deg) scale(0.95)' : 'none',
                  boxShadow: isHovered ? '0 20px 40px rgba(0,0,0,0.1)' : 'none',
                  zIndex: 1
                }}>
                  {isHovered && (
                    <div style={{ position: 'absolute', inset: 0, borderRadius: '24px', overflow: 'hidden' }}>
                      <img src={member.image} alt={member.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                  )}

                  <div style={{ position: 'relative', zIndex: 2, opacity: isHovered ? 0 : 1, transition: 'opacity 0.3s' }}>
                    <h3 style={{ fontSize: '1.5rem', marginBottom: '0.2rem', fontFamily: 'var(--font-body)', fontWeight: 500, color: 'var(--color-charcoal)' }}>{member.name}</h3>
                    <p style={{ fontSize: '0.8rem', color: 'var(--color-muted)', marginBottom: '2rem' }}>{member.role}</p>
                    <div style={{ flex: 1 }}></div>
                    <p style={{ fontSize: '0.8rem', lineHeight: 1.6, color: 'var(--color-charcoal)', opacity: 0.8 }}>
                      {member.description}
                    </p>
                  </div>
                </div>

                {/* Animated Glassmorphism Overlay (Appears on Hover) */}
                <div style={{
                  position: 'absolute',
                  inset: -10,
                  background: 'linear-gradient(to top, rgba(20, 25, 20, 0.9) 0%, rgba(20, 25, 20, 0.2) 100%)',
                  borderRadius: '24px',
                  padding: '2.5rem 2rem',
                  display: 'flex',
                  flexDirection: 'column',
                  opacity: isHovered ? 1 : 0,
                  pointerEvents: 'none',
                  transform: isHovered ? 'rotateZ(-3deg) rotateY(5deg) scale(1.05) translateZ(30px)' : 'rotateZ(0deg) scale(0.95)',
                  transition: 'all 0.5s cubic-bezier(0.25, 1, 0.5, 1)',
                  boxShadow: '0 30px 60px rgba(0,0,0,0.3)',
                  zIndex: 10,
                  color: 'var(--color-ivory)'
                }}>
                  <h3 style={{ fontSize: '1.8rem', marginBottom: '0.2rem', fontFamily: 'var(--font-heading)', textShadow: '0 2px 4px rgba(0,0,0,0.5)' }}>{member.name}</h3>
                  <p style={{ fontSize: '0.8rem', opacity: 0.9, marginBottom: '2rem', textShadow: '0 1px 2px rgba(0,0,0,0.5)' }}>{member.role}</p>
                  <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--color-ivory)', marginBottom: 'auto' }}></div>
                  <p style={{ fontSize: '0.9rem', lineHeight: 1.6, opacity: 1, textShadow: '0 2px 4px rgba(0,0,0,0.6)' }}>
                    {member.description}
                  </p>
                </div>

              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
