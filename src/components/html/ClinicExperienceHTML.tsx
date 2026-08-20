export default function ClinicExperienceHTML() {
  return (
    <div style={{ padding: '8rem 4rem', background: 'var(--color-ivory)', minHeight: '100vh' }}>
      <h2 style={{ fontSize: '4rem', marginBottom: '4rem', textAlign: 'center', color: 'var(--color-charcoal)' }}>
        The <span style={{ fontStyle: 'italic', color: 'var(--color-sage)' }}>Experience</span>
      </h2>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ background: 'var(--color-stone)', height: '400px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>CONSULTATION</div>
        <div style={{ background: 'var(--color-stone)', height: '400px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>CARE</div>
        <div style={{ background: 'var(--color-stone)', height: '400px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>PRECISION</div>
        <div style={{ background: 'var(--color-stone)', height: '400px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>PERSONALIZED</div>
      </div>
    </div>
  )
}
