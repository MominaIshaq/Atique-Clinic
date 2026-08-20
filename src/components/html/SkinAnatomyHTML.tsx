import SkinScene from '../scenes/SkinScene'

export default function SkinAnatomyHTML() {
  return (
    <div style={{ height: '300vh', position: 'relative', pointerEvents: 'none' }}>

      {/* 3D Scene Layer */}
      <div style={{ position: 'sticky', top: 0, left: 0, width: '100%', height: '100vh', zIndex: -1 }}>
        <SkinScene />
      </div>

      {/* Text Overlay Layer */}
      <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}>
        <div style={{ position: 'sticky', top: '20%', left: '10%', mixBlendMode: 'difference', color: 'var(--color-ivory)', zIndex: 2 }}>
          <p style={{ fontSize: '0.8rem', letterSpacing: '2px', opacity: 0.7 }}>01 / EPIDERMIS</p>
          <p style={{ fontSize: '0.8rem', letterSpacing: '2px', opacity: 0.7, marginTop: '20vh' }}>02 / DERMIS</p>
          <p style={{ fontSize: '0.8rem', letterSpacing: '2px', opacity: 0.7, marginTop: '20vh' }}>03 / COLLAGEN</p>
          <p style={{ fontSize: '0.8rem', letterSpacing: '2px', opacity: 0.7, marginTop: '20vh' }}>04 / ELASTIN</p>
        </div>
      </div>
    </div>
  )
}
