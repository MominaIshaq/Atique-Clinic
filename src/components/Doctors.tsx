import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

function DoctorProfile({ name, role, align = 'left' }: { name: string, role: string, align?: 'left' | 'right' }) {
  const containerRef = useRef<HTMLDivElement>(null)
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  })
  
  const yImage = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"])

  return (
    <div ref={containerRef} style={{ 
      display: 'flex', 
      flexDirection: align === 'left' ? 'row' : 'row-reverse',
      alignItems: 'center',
      gap: '4rem',
      marginBottom: '8rem'
    }}>
      <div style={{ flex: 1, height: '600px', overflow: 'hidden', borderRadius: '12px' }}>
        <motion.div style={{ width: '100%', height: '120%', y: yImage, background: 'var(--color-medical-beige)' }}>
          {/* Placeholder for cinematic portrait */}
          <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-charcoal)', opacity: 0.2 }}>
            Portrait Placeholder
          </div>
        </motion.div>
      </div>
      <div style={{ flex: 1, padding: '2rem' }}>
        <h3 style={{ fontSize: '3.5rem', marginBottom: '1rem', color: 'var(--color-warm-white)' }}>{name}</h3>
        <p style={{ fontSize: '1.2rem', color: 'var(--color-sage-accent)', letterSpacing: '1px' }}>{role}</p>
        <p style={{ marginTop: '2rem', opacity: 0.7, lineHeight: 1.8, maxWidth: '400px' }}>
          An internationally recognized expert in aesthetic medicine, dedicated to achieving natural, undetectable enhancements through mastering facial anatomy.
        </p>
      </div>
    </div>
  )
}

export default function Doctors() {
  return (
    <div style={{ padding: '8rem 4rem', background: 'var(--color-charcoal)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <h2 style={{ fontSize: '4rem', marginBottom: '6rem', textAlign: 'center', color: 'var(--color-warm-white)' }}>
          The <span style={{ fontStyle: 'italic', color: 'var(--color-medical-beige)' }}>Masters</span>
        </h2>
        
        <DoctorProfile name="Dr. Elena Rostova" role="Medical Director" />
        <DoctorProfile name="Dr. Julian Hayes" role="Lead Injector" align="right" />
      </div>
    </div>
  )
}
