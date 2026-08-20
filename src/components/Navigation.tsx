import { useState, useEffect } from 'react'

export default function Navigation() {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768)
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault()
    setMenuOpen(false)
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <nav style={{
      position: 'fixed',
      top: '1.5rem', 
      left: '50%',
      transform: 'translateX(-50%)',
      width: '95%', 
      maxWidth: '1400px',
      padding: isMobile ? '1rem 1.5rem' : '1rem 2.5rem',
      display: 'flex', 
      justifyContent: 'space-between', 
      alignItems: 'center',
      zIndex: 9000,
      color: 'var(--color-ivory)',
      textShadow: '0 2px 10px rgba(0,0,0,0.3)',
      pointerEvents: 'auto',
      background: 'rgba(23, 23, 21, 0.15)', // Subtle dark tint for contrast
      backdropFilter: 'blur(16px)',
      WebkitBackdropFilter: 'blur(16px)',
      border: '1px solid rgba(255, 255, 255, 0.1)',
      borderRadius: '50px',
      boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)'
    }}>
      <div style={{ fontSize: '1.5rem', letterSpacing: '4px', fontWeight: 300, fontFamily: 'var(--font-heading)', zIndex: 9001 }}>
        ASTIQUE
      </div>
      
      {isMobile ? (
        <button 
          onClick={() => setMenuOpen(!menuOpen)}
          style={{ 
            background: 'none', border: 'none', color: 'inherit', 
            fontSize: '1.5rem', cursor: 'pointer', zIndex: 9001 
          }}
        >
          {menuOpen ? '✕' : '☰'}
        </button>
      ) : (
        <div style={{ display: 'flex', gap: '2.5rem', fontSize: '0.8rem', letterSpacing: '2px', textTransform: 'uppercase' }}>
          <a href="#treatments" onClick={(e) => handleScrollTo(e, 'treatments')} style={{ color: 'inherit', textDecoration: 'none' }} className="interactive">Treatments</a>
          <a href="#technology" onClick={(e) => handleScrollTo(e, 'technology')} style={{ color: 'inherit', textDecoration: 'none' }} className="interactive">Technology</a>
          <a href="#services" onClick={(e) => handleScrollTo(e, 'services')} style={{ color: 'inherit', textDecoration: 'none' }} className="interactive">Services</a>
          <a href="#products" onClick={(e) => handleScrollTo(e, 'products')} style={{ color: 'inherit', textDecoration: 'none' }} className="interactive">Products</a>
          <a href="#expertise" onClick={(e) => handleScrollTo(e, 'expertise')} style={{ color: 'inherit', textDecoration: 'none' }} className="interactive">Expertise</a>
          <a href="#results" onClick={(e) => handleScrollTo(e, 'results')} style={{ color: 'inherit', textDecoration: 'none' }} className="interactive">Results</a>
        </div>
      )}

      {(!isMobile) && (
        <button className="interactive" style={{
          padding: '1rem 2rem',
          background: 'transparent',
          color: 'inherit',
          border: '1px solid currentColor',
          borderRadius: '30px',
          fontSize: '0.8rem',
          letterSpacing: '1px',
          textTransform: 'uppercase',
          cursor: 'pointer',
          transition: 'background 0.3s'
        }} onClick={() => alert("Book Consultation Modal")}>
          Book Consultation
        </button>
      )}

      {isMobile && menuOpen && (
        <div style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(23, 23, 21, 0.95)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '2rem',
          zIndex: 9000
        }}>
          <a href="#treatments" onClick={(e) => handleScrollTo(e, 'treatments')} style={{ color: 'inherit', textDecoration: 'none', fontSize: '1.2rem', textTransform: 'uppercase', letterSpacing: '2px' }}>Treatments</a>
          <a href="#technology" onClick={(e) => handleScrollTo(e, 'technology')} style={{ color: 'inherit', textDecoration: 'none', fontSize: '1.2rem', textTransform: 'uppercase', letterSpacing: '2px' }}>Technology</a>
          <a href="#services" onClick={(e) => handleScrollTo(e, 'services')} style={{ color: 'inherit', textDecoration: 'none', fontSize: '1.2rem', textTransform: 'uppercase', letterSpacing: '2px' }}>Services</a>
          <a href="#products" onClick={(e) => handleScrollTo(e, 'products')} style={{ color: 'inherit', textDecoration: 'none', fontSize: '1.2rem', textTransform: 'uppercase', letterSpacing: '2px' }}>Products</a>
          <a href="#expertise" onClick={(e) => handleScrollTo(e, 'expertise')} style={{ color: 'inherit', textDecoration: 'none', fontSize: '1.2rem', textTransform: 'uppercase', letterSpacing: '2px' }}>Expertise</a>
          <a href="#results" onClick={(e) => handleScrollTo(e, 'results')} style={{ color: 'inherit', textDecoration: 'none', fontSize: '1.2rem', textTransform: 'uppercase', letterSpacing: '2px' }}>Results</a>
          
          <button style={{
            marginTop: '2rem',
            padding: '1rem 2rem',
            background: 'var(--color-ivory)',
            color: 'var(--color-charcoal)',
            border: 'none',
            borderRadius: '30px',
            fontSize: '1rem',
            textTransform: 'uppercase',
            letterSpacing: '1px',
            cursor: 'pointer'
          }} onClick={() => alert("Book Consultation Modal")}>
            Book Consultation
          </button>
        </div>
      )}
    </nav>
  )
}
