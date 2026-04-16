import { ArrowRight, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

export interface ServicePageData {
  slug: string;
  eyebrow: string;
  title: string;
  titleAccent: string;
  subtitle: string;
  heroDescription: string;
  whatWeDeliver: string[];
  process: { step: string; title: string; desc: string }[];
  metrics: { num: string; label: string }[];
  whyZesh: { title: string; desc: string }[];
  ctaTitle: string;
}

export function ServicePageTemplate({ data }: { data: ServicePageData }) {
  return (
    <div>
      {/* ── HERO ── */}
      <section
        className="hero-pad"
        style={{ position: 'relative', overflow: 'hidden', minHeight: '65vh', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}
      >
        <div className="glow-amber" style={{ top: '-10%', left: '40%', width: '800px', height: '600px', opacity: 0.8 }} />
        <div className="page-container" style={{ position: 'relative', zIndex: 1, maxWidth: '1280px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2rem' }}>
            <Link to="/services" style={{ fontSize: '0.68rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.16em', color: 'var(--text-muted)', transition: 'color 150ms ease' }}
              onMouseEnter={e => ((e.currentTarget as HTMLElement).style.color = 'var(--accent-primary)')}
              onMouseLeave={e => ((e.currentTarget as HTMLElement).style.color = 'var(--text-muted)')}
            >Services</Link>
            <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>›</span>
            <span style={{ fontSize: '0.68rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.16em', color: 'var(--accent-primary)' }}>{data.eyebrow}</span>
          </div>
          <h1 className="display-hero" style={{ maxWidth: '860px', marginBottom: '2rem' }}>
            {data.title}<br />
            <span style={{ color: 'var(--accent-primary)' }}>{data.titleAccent}</span>
          </h1>
          <p style={{ fontSize: 'clamp(1rem, 1.5vw, 1.2rem)', color: 'var(--text-secondary)', lineHeight: 1.8, maxWidth: '560px', marginBottom: '3rem' }}>
            {data.heroDescription}
          </p>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <Link to="/contact" className="btn-primary">Start a project</Link>
            <Link to="/success-stories" className="btn-secondary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              See outcomes <ArrowRight style={{ width: '0.9rem', height: '0.9rem' }} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── WHAT WE DELIVER ── */}
      <section className="sec">
        <div className="page-container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'clamp(3rem, 6vw, 6rem)', alignItems: 'start' }}>
            <div style={{ position: 'sticky', top: '6rem' }}>
              <p className="eyebrow-line" style={{ marginBottom: '1.5rem' }}>Deliverables</p>
              <h2 className="section-heading" style={{ marginBottom: '1.5rem' }}>
                What we<br /><span style={{ color: 'var(--accent-primary)' }}>deliver.</span>
              </h2>
              <p className="body-lg" style={{ fontSize: '0.9rem' }}>{data.subtitle}</p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', borderTop: '1px solid var(--border-subtle)' }}>
              {data.whatWeDeliver.map((item, i) => (
                <div
                  key={i}
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '1.25rem',
                    padding: 'clamp(1.25rem, 2.5vw, 2rem) 0',
                    borderBottom: '1px solid var(--border-subtle)',
                    transition: 'background 280ms ease',
                  }}
                  onMouseEnter={e => ((e.currentTarget as HTMLElement).style.background = 'rgba(252,175,59,0.03)')}
                  onMouseLeave={e => ((e.currentTarget as HTMLElement).style.background = 'transparent')}
                >
                  <CheckCircle style={{ width: '1rem', height: '1rem', color: 'var(--accent-primary)', flexShrink: 0, marginTop: '0.15rem' }} />
                  <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: 1.75 }}>{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── METRICS ── */}
      <section className="sec">
        <div className="page-container">
          <div
            className="grid-table stats-grid"
            style={{ display: 'grid', gridTemplateColumns: `repeat(${data.metrics.length}, 1fr)` }}
          >
            {data.metrics.map((m) => (
              <div key={m.label} className="grid-cell" style={{ padding: 'clamp(2rem, 4vw, 3.5rem)' }}>
                <p style={{ fontWeight: 900, fontSize: 'clamp(2.2rem, 4.5vw, 3.5rem)', lineHeight: 1, color: 'var(--accent-primary)', letterSpacing: '-0.04em', marginBottom: '0.75rem' }}>
                  {m.num}
                </p>
                <p className="eyebrow">{m.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── OUR PROCESS ── */}
      <section className="sec" style={{ position: 'relative', overflow: 'hidden' }}>
        <div className="glow-dark" style={{ top: '10%', left: '30%', width: '600px', height: '600px', opacity: 0.7 }} />
        <div className="page-container" style={{ position: 'relative', zIndex: 1 }}>
          <p className="eyebrow-line" style={{ marginBottom: 'clamp(2rem, 4vw, 3.5rem)' }}>How we do it</p>
          <h2 className="section-heading" style={{ marginBottom: 'clamp(3rem, 5vw, 5rem)' }}>Our process.</h2>
          <div
            className="grid-table"
            style={{ display: 'grid', gridTemplateColumns: `repeat(${data.process.length}, 1fr)` }}
          >
            {data.process.map((p) => (
              <div key={p.step} className="grid-cell" style={{ padding: 'clamp(1.75rem, 3.5vw, 3rem)' }}>
                <p className="label-mono" style={{ color: 'var(--accent-primary)', marginBottom: '1.25rem' }}>{p.step}</p>
                <h3 style={{ fontWeight: 800, fontSize: 'clamp(0.95rem, 1.5vw, 1.2rem)', color: 'white', textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: '1rem' }}>{p.title}</h3>
                <p className="body-sm" style={{ lineHeight: 1.8 }}>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY ZESH ── */}
      <section className="sec">
        <div className="page-container">
          <p className="eyebrow-line" style={{ marginBottom: 'clamp(2rem, 4vw, 3.5rem)' }}>Why Zesh</p>
          <h2 className="section-heading" style={{ marginBottom: 'clamp(2.5rem, 5vw, 4rem)' }}>
            The Zesh <span style={{ color: 'var(--accent-primary)' }}>difference.</span>
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1px', background: 'var(--border-subtle)' }}>
            {data.whyZesh.map((item) => (
              <div
                key={item.title}
                className="grid-cell"
                style={{ padding: 'clamp(2rem, 3.5vw, 3rem)', background: 'var(--bg-primary)' }}
              >
                <h3 style={{ fontWeight: 800, fontSize: '1rem', color: 'white', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '1rem' }}>{item.title}</h3>
                <p className="body-sm" style={{ lineHeight: 1.82 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="sec-last">
        <div className="page-container">
          <div
            className="surface-card"
            style={{ padding: 'clamp(3rem, 6vw, 6rem)', position: 'relative', overflow: 'hidden', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '2rem', flexWrap: 'wrap' }}
          >
            <div className="glow-amber" style={{ top: '-30%', right: '-10%', width: '450px', height: '450px', opacity: 0.45 }} />
            <div style={{ position: 'relative', maxWidth: '560px' }}>
              <p className="eyebrow-line" style={{ marginBottom: '1.5rem' }}>Ready to start</p>
              <h2 className="section-heading">{data.ctaTitle}</h2>
            </div>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', position: 'relative', flexShrink: 0 }}>
              <Link to="/contact" className="btn-primary">Get started</Link>
              <Link to="/success-stories" className="btn-secondary">View outcomes</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
