import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const caseStudies = [
  {
    num: '01',
    client: 'D2C Beauty Launch',
    category: 'Brand Identity + Social',
    title: 'Reframed the brand and rebuilt the digital storefront around conversion.',
    result: '+38% Purchase Intent',
    secondary: '−22% CAC in 90 days',
    summary: 'Strong products, fragmented identity. We aligned the visual system, optimized storytelling, and simplified the purchase funnel — reducing cost of acquisition significantly in the first quarter.',
  },
  {
    num: '02',
    client: 'B2B SaaS Growth Sprint',
    category: 'SEO + Content Strategy',
    title: 'Turned a generic product site into a sharp operator-facing narrative.',
    result: '+44% Organic Traffic',
    secondary: '40 authority articles published',
    summary: 'Software companies often drown their message in features. We shifted the narrative to business outcomes, restructured the landing page hierarchy, and dominated targeted SERPs within 4 months.',
  },
  {
    num: '03',
    client: 'Global Services Firm',
    category: 'Strategy + Web Development',
    title: 'Built a lean cross-market execution system across campaigns, content, and design.',
    result: '3× Campaign Velocity',
    secondary: 'Deployed in 6 markets',
    summary: 'Operating globally required a system that could localize without losing the brand anchor. We consolidated media operations and established a universal design system used across 6 regional markets.',
  },
];

export function SuccessStories() {
  return (
    <div>
      {/* ─── Hero ─── */}
      <section
        className="hero-pad"
        style={{ position: 'relative', overflow: 'hidden', minHeight: '58vh', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}
      >
        <div className="glow-amber" style={{ top: '-5%', right: '10%', width: '600px', height: '500px', opacity: 0.65 }} />
        <div className="page-container" style={{ position: 'relative', zIndex: 1 }}>
          <p className="eyebrow-line" style={{ marginBottom: '2rem' }}>Impact over aesthetics</p>
          <h1 className="display-hero" style={{ maxWidth: '760px', marginBottom: '2rem' }}>
            Outcomes that <span style={{ color: 'var(--accent-primary)' }}>move markets.</span>
          </h1>
          <p className="body-lg" style={{ maxWidth: '480px' }}>
            We measure our work by the friction it removes and the revenue it generates. Selected signals from recent sprints.
          </p>
        </div>
      </section>

      {/* ─── Case Studies ─── */}
      <section className="sec">
        <div className="page-container">
          <div style={{ borderTop: '1px solid var(--border-subtle)' }}>
            {caseStudies.map((c) => (
              <div
                key={c.num}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '3rem 1fr auto',
                  alignItems: 'start',
                  gap: 'clamp(1.5rem, 3.5vw, 3rem)',
                  padding: 'clamp(2.5rem, 5vw, 4rem) clamp(0.5rem, 2vw, 1rem)',
                  borderBottom: '1px solid var(--border-subtle)',
                  transition: 'background 280ms ease',
                }}
                onMouseEnter={e => (e.currentTarget.style.background = 'rgba(252,175,59,0.03)')}
                onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
              >
                <p className="label-mono" style={{ color: 'var(--accent-primary)', opacity: 0.55, paddingTop: '0.2rem' }}>{c.num}</p>
                <div>
                  <p className="eyebrow" style={{ marginBottom: '0.75rem' }}>{c.client} · {c.category}</p>
                  <h2 style={{ fontWeight: 800, fontSize: 'clamp(1.2rem, 2.5vw, 2rem)', lineHeight: 1.15, letterSpacing: '-0.025em', color: 'white', marginBottom: '1.25rem' }}>
                    {c.title}
                  </h2>
                  <p className="body-sm" style={{ maxWidth: '620px', lineHeight: 1.85 }}>{c.summary}</p>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.75rem', paddingTop: '0.2rem', flexShrink: 0, minWidth: '160px' }}>
                  <p style={{ fontWeight: 900, fontSize: 'clamp(1rem, 2vw, 1.35rem)', color: 'var(--accent-primary)', letterSpacing: '-0.03em', whiteSpace: 'nowrap', textAlign: 'right' }}>
                    {c.result}
                  </p>
                  <p className="label-mono" style={{ textAlign: 'right', whiteSpace: 'nowrap' }}>{c.secondary}</p>
                  <ArrowUpRight style={{ width: '1.125rem', height: '1.125rem', color: 'var(--text-muted)', marginTop: '0.5rem' }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section className="sec-last">
        <div className="page-container">
          <div
            className="surface-card"
            style={{
              padding: 'clamp(2.5rem, 5vw, 5rem)',
              position: 'relative',
              overflow: 'hidden',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '2rem',
              flexWrap: 'wrap',
            }}
          >
            <h2 className="section-heading" style={{ maxWidth: '500px' }}>
              See how we can optimize your trajectory.
            </h2>
            <Link to="/contact" className="btn-primary" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', flexShrink: 0, position: 'relative' }}>
              Let's build <ArrowRight style={{ width: '1rem', height: '1rem' }} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
