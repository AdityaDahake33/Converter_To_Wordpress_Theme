import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const industries = [
  { id: '01', name: 'B2B', tag: 'Enterprise', desc: 'Account-based marketing and enterprise pipeline building for complex B2B sales cycles.' },
  { id: '02', name: 'B2C', tag: 'Consumer', desc: 'Mass market strategies designed to convert browsers into loyal, repeat buyers at scale.' },
  { id: '03', name: 'D2C', tag: 'Commerce', desc: 'Direct-to-consumer campaigns and brand systems built for growth and long-term retention.' },
  { id: '04', name: 'SaaS', tag: 'Software', desc: 'PLG, freemium funnels, and content-led acquisition mechanisms for software products.' },
  { id: '05', name: 'E-Commerce', tag: 'Retail', desc: 'Performance-led campaigns across paid, organic, email, and marketplace channels.' },
  { id: '06', name: 'Healthcare', tag: 'Med-Tech', desc: 'Compliant, trust-driven campaigns for med-tech platforms, clinics, and wellness brands.' },
  { id: '07', name: 'Real Estate', tag: 'Property', desc: 'Lead generation systems and digital credibility-building for property brands and agents.' },
  { id: '08', name: 'IT & Software', tag: 'Tech', desc: 'Technical content authority, developer marketing, and brand strategy for IT firms.' },
  { id: '09', name: 'AI & Technology', tag: 'Frontier', desc: 'Sharp positioning frameworks for AI-first products competing in a fast-moving landscape.' },
  { id: '10', name: 'Education', tag: 'EdTech', desc: 'Student acquisition and institutional brand building for EdTech platforms and academies.' },
];

export function Industries() {
  return (
    <div>
      {/* ─── Hero ─── */}
      <section
        className="hero-pad"
        style={{ position: 'relative', overflow: 'hidden', minHeight: '60vh', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}
      >
        <div className="glow-amber" style={{ top: '-5%', left: '45%', width: '700px', height: '500px', opacity: 0.7 }} />
        <div className="page-container" style={{ position: 'relative', zIndex: 1 }}>
          <p className="eyebrow-line" style={{ marginBottom: '2rem' }}>Market Verticals</p>
          <h1 className="display-hero" style={{ maxWidth: '700px', marginBottom: '2rem' }}>
            Domain-specific <span style={{ color: 'var(--accent-primary)' }}>precision.</span>
          </h1>
          <p className="body-lg" style={{ maxWidth: '480px' }}>
            Different markets demand different go-to-market mechanics. We apply operator-level domain insight across these core sectors.
          </p>
        </div>
      </section>

      {/* ─── Industries Table List ─── */}
      <section className="sec">
        <div className="page-container">
          <div style={{ borderTop: '1px solid var(--border-subtle)' }}>
            {industries.map((item) => (
              <Link
                key={item.id}
                to="/contact"
                style={{
                  display: 'grid',
                  gridTemplateColumns: '3rem 160px 1fr 60px',
                  alignItems: 'center',
                  padding: 'clamp(1.25rem, 2.5vw, 2rem) clamp(0.5rem, 2vw, 1.5rem)',
                  borderBottom: '1px solid var(--border-subtle)',
                  gap: 'clamp(1rem, 3vw, 2.5rem)',
                  transition: 'background 280ms ease',
                }}
                onMouseEnter={e => (e.currentTarget.style.background = 'rgba(252,175,59,0.04)')}
                onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
              >
                <p className="label-mono" style={{ color: 'var(--accent-primary)', opacity: 0.55 }}>{item.id}</p>
                <div>
                  <h3 style={{ fontWeight: 900, fontSize: 'clamp(0.82rem, 1.5vw, 1rem)', color: 'white', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '0.25rem' }}>{item.name}</h3>
                  <span className="label-mono" style={{ padding: '0.15rem 0.5rem', border: '1px solid var(--border-subtle)', fontSize: '0.6rem', color: 'var(--text-muted)' }}>{item.tag}</span>
                </div>
                <p className="body-sm" style={{ fontSize: '0.85rem', lineHeight: 1.7 }}>{item.desc}</p>
                <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                  <ArrowRight style={{ width: '1rem', height: '1rem', color: 'var(--text-muted)', transition: 'color 200ms ease, transform 200ms ease' }} className="group-hover:text-[var(--accent-primary)]" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section className="sec-last">
        <div className="page-container">
          <div
            className="surface-card"
            style={{ padding: 'clamp(3rem, 6vw, 6rem)', position: 'relative', overflow: 'hidden' }}
          >
            <div className="glow-dark" style={{ bottom: '-20%', right: '0%', width: '400px', height: '400px', opacity: 0.6 }} />
            <div style={{ position: 'relative', maxWidth: '520px' }}>
              <p className="eyebrow-line" style={{ marginBottom: '1.5rem' }}>Don't see your market?</p>
              <h2 className="section-heading" style={{ marginBottom: '1.25rem' }}>Let's talk.</h2>
              <p className="body-lg" style={{ marginBottom: '2.5rem' }}>
                Our strategic architecture applies to complex, nuanced categories. Let's discuss your specific market constraints.
              </p>
              <Link to="/contact" className="btn-primary" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                Consult with us <ArrowRight style={{ width: '1rem', height: '1rem' }} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
