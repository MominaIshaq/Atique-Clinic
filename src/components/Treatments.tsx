import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

const treatments = [
  { title: 'Skin Rejuvenation', desc: 'Advanced laser and light therapies to restore youthful clarity and texture.' },
  { title: 'Facial Sculpting', desc: 'Subtle, strategic enhancements using premium dermal fillers.' },
  { title: 'Injectables', desc: 'Precision neuromodulators for a rested, natural appearance.' },
  { title: 'Hair Restoration', desc: 'Cutting-edge protocols for stimulating follicle health and growth.' }
]

function TreatmentCard({ title, desc, index }: { title: string, desc: string, index: number }) {
  const cardRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["0 1", "1.2 1"]
  })

  const y = useTransform(scrollYProgress, [0, 1], [100, 0])
  const opacity = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <motion.div 
      ref={cardRef}
      style={{ y, opacity }}
      whileHover={{ y: -10, rotateX: 5, rotateY: -5, boxShadow: "0 25px 50px -12px rgba(0,0,0,0.5)" }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="treatment-card"
    >
      <div style={{
        padding: '3rem',
        background: 'rgba(232, 226, 216, 0.03)',
        border: '1px solid rgba(232, 226, 216, 0.1)',
        backdropFilter: 'blur(10px)',
        borderRadius: '24px',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        cursor: 'pointer'
      }}>
        <div style={{ fontSize: '1.5rem', color: 'var(--color-sage-accent)', marginBottom: '2rem' }}>
          0{index + 1}
        </div>
        <div>
          <h3 style={{ fontSize: '2rem', marginBottom: '1rem', color: 'var(--color-warm-white)' }}>{title}</h3>
          <p style={{ color: 'var(--color-warm-white)', opacity: 0.7, lineHeight: 1.6 }}>{desc}</p>
        </div>
      </div>
    </motion.div>
  )
}

export default function Treatments() {
  return (
    <div style={{ padding: '8rem 4rem', background: 'var(--color-charcoal)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <h2 style={{ fontSize: '4rem', marginBottom: '4rem', textAlign: 'center', color: 'var(--color-warm-white)' }}>
          Curated <span style={{ fontStyle: 'italic', color: 'var(--color-medical-beige)' }}>Treatments</span>
        </h2>
        
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
          gap: '2rem',
          perspective: '1000px'
        }}>
          {treatments.map((t, i) => (
            <TreatmentCard key={i} title={t.title} desc={t.desc} index={i} />
          ))}
        </div>
      </div>
    </div>
  )
}
