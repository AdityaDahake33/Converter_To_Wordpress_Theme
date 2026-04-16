import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const capabilities = [
  { id: '01', title: 'SEO', category: 'Search', desc: 'Organic growth modeling, technical audits, and keyword architecture that compound over time.' },
  { id: '02', title: 'AEO', category: 'Search', desc: 'Answer Engine Optimization — positioning your brand for AI-powered search and featured snippets.' },
  { id: '03', title: 'GEO', category: 'Search', desc: 'Generative Engine Optimization to ensure you appear in ChatGPT, Gemini, and Perplexity results.' },
  { id: '04', title: 'Local SEO', category: 'Search', desc: 'Dominate local markets through targeted map-pack visibility and location-based content strategy.' },
  { id: '05', title: 'Social Media', category: 'Growth', desc: 'Brand narrative, community traction, and creator partnerships to drive discovery and loyalty.' },
  { id: '06', title: 'Lead Generation', category: 'Growth', desc: 'Funnel architecture and performance campaigns built to fill your pipeline with high-intent buyers.' },
  { id: '07', title: 'Web Development', category: 'Build', desc: 'High-performance, editorial-grade digital storefronts and marketing websites built to convert.' },
  { id: '08', title: 'Strategy & Consulting', category: 'Strategy', desc: 'C-suite growth alignment, market entry frameworks, and competitive landscape analysis.' },
];

export function Services() {
  return (
    <div>
      {/* ─── Hero ─── */}
      <section
        className="hero-pad"
        style={{ position: 'relative', overflow: 'hidden', minHeight: '65vh', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}
      >
        <div className="glow-amber" style={{ top: '-10%', left: '35%', width: '800px', height: '600px', opacity: 0.75 }} />
        <div className="page-container" style={{ position: 'relative', zIndex: 1 }}>
          <p className="eyebrow-line" style={{ marginBottom: '2rem' }}>Our Capabilities</p>
          <h1 className="display-hero" style={{ maxWidth: '780px', marginBottom: '2rem' }}>
            Systems built for<br />
            <span style={{ color: 'var(--accent-primary)' }}>total market visibility.</span>
          </h1>
          <p className="body-lg" style={{ maxWidth: '520px' }}>
            We don't just run campaigns. We build scalable digital architectures across search, social, and web to capture intent wherever it happens.
          </p>
        </div>
      </section>

      {/* ─── Capabilities Grid ─── */}
      <section className="sec">
        <div className="page-container">
          <p className="eyebrow-line" style={{ marginBottom: 'clamp(2rem, 4vw, 3.5rem)' }}>Service Matrix</p>
          <div
            className="grid-table pg-col-4"
            style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)' }}
          >
            {capabilities.map((cap) => (
              <div
                key={cap.id}
                className="grid-cell"
                style={{ padding: 'clamp(1.75rem, 3.5vw, 3rem)', minHeight: '240px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <p className="label-mono" style={{ color: 'var(--accent-primary)', opacity: 0.7 }}>{cap.id}</p>
                  <span className="label-mono" style={{ padding: '0.2rem 0.6rem', border: '1px solid var(--border-subtle)', color: 'var(--text-muted)', fontSize: '0.6rem' }}>{cap.category}</span>
                </div>
                <div>
                  <h3 style={{ fontWeight: 800, fontSize: 'clamp(0.9rem, 1.5vw, 1.1rem)', color: 'white', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '0.85rem' }}>{cap.title}</h3>
                  <p className="body-sm" style={{ fontSize: '0.83rem', lineHeight: 1.78 }}>{cap.desc}</p>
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
            <div className="glow-amber" style={{ top: '-40%', right: '-5%', width: '400px', height: '400px', opacity: 0.45 }} />
            <h2 className="section-heading" style={{ position: 'relative', maxWidth: '520px' }}>
              Identify your growth bottlenecks today.
            </h2>
            <Link to="/contact" className="btn-primary" style={{ position: 'relative' }}>
              Start an audit <ArrowRight style={{ width: '1rem', height: '1rem' }} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
