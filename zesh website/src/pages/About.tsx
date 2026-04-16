export function About() {
  const pillars = [
    {
      label: 'The Philosophy',
      body: 'Most agencies sell hours; we sell outcomes. We eliminated the bloated account management layer, putting you directly in touch with the operators who do the work. Every decision must earn its return.',
    },
    {
      label: 'The Geography',
      body: 'We run a strictly remote-first infrastructure spanning India + USA. This allows us to move across time zones effortlessly, sourcing premier talent globally while maintaining the cost-efficiency our clients depend on.',
    },
    {
      label: 'The People',
      body: 'Our team consists of brand strategists, performance marketers, engineers, and content operators who have built and scaled brands across consumer, B2B, SaaS, and enterprise categories globally.',
    },
    {
      label: 'The Standard',
      body: 'Execution over Decoration. Every piece of work is measured against a performance benchmark. We don\'t ship work we\'re not proud of, and we don\'t hide behind aesthetics when results are what matters.',
    },
  ];

  return (
    <div>
      {/* ─── Hero ─── */}
      <section
        className="hero-pad"
        style={{ position: 'relative', overflow: 'hidden', minHeight: '62vh', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}
      >
        <div className="glow-amber" style={{ top: '-5%', left: '30%', width: '700px', height: '550px', opacity: 0.7 }} />
        <div className="page-container" style={{ position: 'relative', zIndex: 1 }}>
          <p className="eyebrow-line" style={{ marginBottom: '2rem' }}>Operating Model</p>
          <h1 className="display-hero" style={{ maxWidth: '720px', marginBottom: '2rem' }}>
            Less agency bloat.<br />
            <span style={{ color: 'var(--accent-primary)' }}>More execution.</span>
          </h1>
          <p className="body-lg" style={{ maxWidth: '520px', lineHeight: 1.85 }}>
            Zesh was built to solve the frustration of working with traditional marketing firms. We believe in lean operations, fast delivery, and systems that align directly with business goals.
          </p>
        </div>
      </section>

      {/* ─── 2×2 Pillar Grid ─── */}
      <section className="sec">
        <div className="page-container">
          <div
            className="grid-table pg-col-2"
            style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)' }}
          >
            {pillars.map((item) => (
              <div
                key={item.label}
                className="grid-cell"
                style={{ padding: 'clamp(2rem, 4.5vw, 4rem)', transition: 'background 300ms ease' }}
                onMouseEnter={e => (e.currentTarget.style.background = 'rgba(252,175,59,0.03)')}
                onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
              >
                <p className="eyebrow-line" style={{ marginBottom: 'clamp(1.5rem, 3vw, 2.5rem)' }}>{item.label}</p>
                <p className="body-lg" style={{ lineHeight: 1.88, fontSize: 'clamp(0.88rem, 1.2vw, 1rem)' }}>{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Careers CTA ─── */}
      <section className="sec-last">
        <div className="page-container">
          <div
            className="surface-card"
            style={{ padding: 'clamp(3rem, 6vw, 6rem)', position: 'relative', overflow: 'hidden' }}
          >
            <div className="glow-amber" style={{ bottom: '-30%', right: '5%', width: '400px', height: '400px', opacity: 0.4 }} />
            <div style={{ position: 'relative', maxWidth: '520px' }}>
              <p className="eyebrow-line" style={{ marginBottom: '2rem' }}>Careers</p>
              <h2 className="section-heading" style={{ marginBottom: '1.25rem' }}>Join the ecosystem.</h2>
              <p className="body-lg" style={{ marginBottom: 'clamp(2rem, 4vw, 3rem)' }}>
                We're always looking for sharp operators across growth, media, and tech. Remote-first, outcome-driven, zero bureaucracy.
              </p>
              <a href="mailto:careers@zeshagency.com" className="btn-secondary" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', width: 'max-content' }}>
                careers@zeshagency.com
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
