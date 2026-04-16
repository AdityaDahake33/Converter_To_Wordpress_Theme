import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export interface IndustryPageData {
  slug: string;
  eyebrow: string;
  title: string;
  titleAccent: string;
  heroDescription: string;
  challenges: { title: string; desc: string }[];
  solutions: { num: string; title: string; desc: string }[];
  metrics: { num: string; label: string }[];
  ctaTitle: string;
}

export function IndustryPageTemplate({ data }: { data: IndustryPageData }) {
  return (
    <div>
      {/* ── HERO ── */}
      <section
        className="hero-pad"
        style={{ position: 'relative', overflow: 'hidden', minHeight: '62vh', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}
      >
        <div className="glow-amber" style={{ top: '-10%', left: '40%', width: '800px', height: '600px', opacity: 0.75 }} />
        <div className="page-container" style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2rem' }}>
            <Link to="/industries" style={{ fontSize: '0.68rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.16em', color: 'var(--text-muted)', transition: 'color 150ms ease' }}
              onMouseEnter={e => ((e.currentTarget as HTMLElement).style.color = 'var(--accent-primary)')}
              onMouseLeave={e => ((e.currentTarget as HTMLElement).style.color = 'var(--text-muted)')}
            >Industries</Link>
            <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>›</span>
            <span style={{ fontSize: '0.68rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.16em', color: 'var(--accent-primary)' }}>{data.eyebrow}</span>
          </div>
          <h1 className="display-hero" style={{ maxWidth: '860px', marginBottom: '2rem' }}>
            {data.title}<br />
            <span style={{ color: 'var(--accent-primary)' }}>{data.titleAccent}</span>
          </h1>
          <p style={{ fontSize: 'clamp(1rem, 1.5vw, 1.15rem)', color: 'var(--text-secondary)', lineHeight: 1.85, maxWidth: '560px', marginBottom: '3rem' }}>
            {data.heroDescription}
          </p>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <Link to="/contact" className="btn-primary">Talk to an expert</Link>
            <Link to="/services" className="btn-secondary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              Our services <ArrowRight style={{ width: '0.9rem', height: '0.9rem' }} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── CHALLENGES ── */}
      <section className="sec">
        <div className="page-container">
          <p className="eyebrow-line" style={{ marginBottom: 'clamp(2rem, 4vw, 3.5rem)' }}>The challenge</p>
          <h2 className="section-heading" style={{ marginBottom: 'clamp(2.5rem, 5vw, 4.5rem)' }}>
            What this market<br /><span style={{ color: 'var(--accent-primary)' }}>demands.</span>
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1px', background: 'var(--border-subtle)' }}>
            {data.challenges.map((c) => (
              <div
                key={c.title}
                className="grid-cell"
                style={{ padding: 'clamp(2rem, 3.5vw, 3rem)', background: 'var(--bg-primary)', transition: 'background 300ms ease' }}
                onMouseEnter={e => ((e.currentTarget as HTMLElement).style.background = 'rgba(252,175,59,0.04)')}
                onMouseLeave={e => ((e.currentTarget as HTMLElement).style.background = 'var(--bg-primary)')}
              >
                <h3 style={{ fontWeight: 800, fontSize: '1rem', color: 'white', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '1rem' }}>{c.title}</h3>
                <p className="body-sm" style={{ lineHeight: 1.82 }}>{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SOLUTIONS ── */}
      <section className="sec" style={{ position: 'relative', overflow: 'hidden' }}>
        <div className="glow-dark" style={{ top: '5%', left: '30%', width: '700px', height: '700px', opacity: 0.7 }} />
        <div className="page-container" style={{ position: 'relative', zIndex: 1 }}>
          <p className="eyebrow-line" style={{ marginBottom: 'clamp(2rem, 4vw, 3.5rem)' }}>Our approach</p>
          <h2 className="section-heading" style={{ marginBottom: 'clamp(3rem, 5vw, 5rem)' }}>
            How Zesh <span style={{ color: 'var(--accent-primary)' }}>executes.</span>
          </h2>
          <div style={{ borderTop: '1px solid var(--border-subtle)' }}>
            {data.solutions.map((s) => (
              <div
                key={s.num}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '3rem 1fr',
                  gap: 'clamp(1.5rem, 3vw, 3rem)',
                  padding: 'clamp(2rem, 4vw, 3.5rem) clamp(0.5rem, 2vw, 1rem)',
                  borderBottom: '1px solid var(--border-subtle)',
                  transition: 'background 280ms ease',
                }}
                onMouseEnter={e => ((e.currentTarget as HTMLElement).style.background = 'rgba(252,175,59,0.04)')}
                onMouseLeave={e => ((e.currentTarget as HTMLElement).style.background = 'transparent')}
              >
                <p className="label-mono" style={{ color: 'var(--accent-primary)', opacity: 0.6, paddingTop: '0.15rem' }}>{s.num}</p>
                <div>
                  <h3 style={{ fontWeight: 800, fontSize: 'clamp(1rem, 2vw, 1.35rem)', color: 'white', letterSpacing: '-0.01em', marginBottom: '0.85rem' }}>{s.title}</h3>
                  <p className="body-sm" style={{ lineHeight: 1.82, maxWidth: '680px' }}>{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── METRICS ── */}
      <section className="sec">
        <div className="page-container">
          <p className="eyebrow-line" style={{ marginBottom: 'clamp(2rem, 4vw, 3rem)' }}>Results we deliver</p>
          <div
            className="grid-table"
            style={{ display: 'grid', gridTemplateColumns: `repeat(${data.metrics.length}, 1fr)` }}
          >
            {data.metrics.map((m) => (
              <div key={m.label} className="grid-cell" style={{ padding: 'clamp(2rem, 4vw, 3.5rem)' }}>
                <p style={{ fontWeight: 900, fontSize: 'clamp(2rem, 4vw, 3.2rem)', lineHeight: 1, color: 'var(--accent-primary)', letterSpacing: '-0.04em', marginBottom: '0.75rem' }}>
                  {m.num}
                </p>
                <p className="eyebrow">{m.label}</p>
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
              <p className="eyebrow-line" style={{ marginBottom: '1.5rem' }}>Get started</p>
              <h2 className="section-heading">{data.ctaTitle}</h2>
            </div>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', position: 'relative', flexShrink: 0 }}>
              <Link to="/contact" className="btn-primary">Schedule a call</Link>
              <Link to="/success-stories" className="btn-secondary">View outcomes</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
