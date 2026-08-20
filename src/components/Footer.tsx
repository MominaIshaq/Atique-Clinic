export default function Footer() {
  return (
    <footer style={{ 
      position: 'relative', 
      padding: '8rem 4rem 4rem', 
      background: 'linear-gradient(to bottom, var(--color-charcoal), #111411)',
      textAlign: 'center',
      overflow: 'hidden'
    }}>
      <div style={{ position: 'relative', zIndex: 10 }}>
        <h2 style={{ fontSize: '5rem', marginBottom: '3rem', color: 'var(--color-warm-white)' }}>
          Begin Your <span style={{ fontStyle: 'italic', color: 'var(--color-sage-accent)' }}>Consultation.</span>
        </h2>
        
        <button style={{
          padding: '1.2rem 3rem',
          background: 'transparent',
          color: 'var(--color-warm-white)',
          border: '1px solid rgba(247, 245, 240, 0.3)',
          borderRadius: '30px',
          fontSize: '1rem',
          cursor: 'pointer',
          fontFamily: 'var(--font-body)',
          fontWeight: 400,
          transition: 'all 0.3s ease',
          letterSpacing: '1px',
          backdropFilter: 'blur(10px)'
        }} onMouseEnter={(e) => {
          e.currentTarget.style.background = 'var(--color-warm-white)'
          e.currentTarget.style.color = 'var(--color-charcoal)'
        }} onMouseLeave={(e) => {
          e.currentTarget.style.background = 'transparent'
          e.currentTarget.style.color = 'var(--color-warm-white)'
        }}>
          Book Appointment
        </button>
      </div>

      <div style={{
        marginTop: '8rem',
        paddingTop: '2rem',
        borderTop: '1px solid rgba(255,255,255,0.1)',
        display: 'flex',
        justifyContent: 'space-between',
        color: 'var(--color-warm-white)',
        opacity: 0.5,
        fontSize: '0.9rem'
      }}>
        <p>&copy; 2026 Aura Clinic. All rights reserved.</p>
        <div style={{ display: 'flex', gap: '2rem' }}>
          <a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>Privacy</a>
          <a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>Terms</a>
          <a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>Instagram</a>
        </div>
      </div>

      {/* Soft animated gradient orb */}
      <div style={{
        position: 'absolute',
        bottom: '-20%',
        left: '50%',
        transform: 'translateX(-50%)',
        width: '60vw',
        height: '60vw',
        background: 'radial-gradient(circle, rgba(168,181,162,0.1) 0%, rgba(7,7,7,0) 70%)',
        borderRadius: '50%',
        pointerEvents: 'none',
        zIndex: 1
      }}></div>
    </footer>
  )
}
