import { ArrowRight } from 'lucide-react';

const posts = [
  { num: '01', title: 'The death of the generic SaaS landing page', date: 'Mar 2026', category: 'Analysis', readTime: '4 min', excerpt: 'Why brands pushing feature matrices are losing to category designers who map directly to operator outcomes. The new rules of conversion architecture.' },
  { num: '02', title: 'Why your performance creative is fatiguing in 72 hours', date: 'Feb 2026', category: 'Media Execution', readTime: '6 min', excerpt: 'Platform algorithms have fundamentally shifted. Stop relying on volume and start engineering narrative friction points that hold attention past the first second.' },
  { num: '03', title: 'Bridging the gap between the CMO and CTO', date: 'Jan 2026', category: 'Strategy', readTime: '5 min', excerpt: 'When marketing and technical roadmaps do not synchronize, execution grinds to a halt. Here is the operational fix that actually works at scale.' },
  { num: '04', title: 'AEO: The next frontier of search visibility', date: 'Dec 2025', category: 'SEO / AEO', readTime: '7 min', excerpt: 'As AI assistants become primary search interfaces, answer engine optimization is no longer optional. Early movers will own the next decade of organic traffic.' },
];

export function Blog() {
  return (
    <div>
      {/* ─── Hero ─── */}
      <section
        className="hero-pad"
        style={{ position: 'relative', overflow: 'hidden', minHeight: '55vh', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}
      >
        <div className="glow-amber" style={{ top: '-5%', left: '20%', width: '700px', height: '450px', opacity: 0.65 }} />
        <div className="page-container" style={{ position: 'relative', zIndex: 1 }}>
          <p className="eyebrow-line" style={{ marginBottom: '2rem' }}>Editorial</p>
          <h1 className="display-hero" style={{ maxWidth: '580px', marginBottom: '2rem' }}>
            Operator <span style={{ color: 'var(--accent-primary)' }}>intel.</span>
          </h1>
          <p className="body-lg" style={{ maxWidth: '460px' }}>
            Deep dives on brand architecture, growth mechanics, and technical infrastructure required to scale modern companies.
          </p>
        </div>
      </section>

      {/* ─── Articles Table ─── */}
      <section className="sec">
        <div className="page-container">
          <div style={{ borderTop: '1px solid var(--border-subtle)' }}>
            {posts.map((post) => (
              <div
                key={post.num}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '3rem 200px 1fr 3rem',
                  alignItems: 'start',
                  padding: 'clamp(1.75rem, 3.5vw, 3rem) clamp(0.5rem, 2vw, 1rem)',
                  borderBottom: '1px solid var(--border-subtle)',
                  gap: 'clamp(1rem, 3vw, 2.5rem)',
                  cursor: 'pointer',
                  transition: 'background 280ms ease',
                }}
                onMouseEnter={e => (e.currentTarget.style.background = 'rgba(252,175,59,0.04)')}
                onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
              >
                <p className="label-mono" style={{ color: 'var(--accent-primary)', opacity: 0.55, paddingTop: '0.15rem' }}>{post.num}</p>
                <div>
                  <p className="eyebrow" style={{ color: 'var(--accent-primary)', marginBottom: '0.5rem' }}>{post.category}</p>
                  <p className="label-mono" style={{ marginBottom: '0.25rem' }}>{post.date}</p>
                  <p className="label-mono">{post.readTime} read</p>
                </div>
                <div>
                  <h2 style={{
                    fontWeight: 800,
                    fontSize: 'clamp(1rem, 2vw, 1.3rem)',
                    color: 'white',
                    letterSpacing: '-0.015em',
                    lineHeight: 1.2,
                    marginBottom: '0.9rem',
                  }}>
                    {post.title}
                  </h2>
                  <p className="body-sm" style={{ lineHeight: 1.8 }}>{post.excerpt}</p>
                </div>
                <div style={{ display: 'flex', justifyContent: 'flex-end', paddingTop: '0.2rem' }}>
                  <ArrowRight style={{ width: '1rem', height: '1rem', color: 'var(--text-muted)' }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Newsletter ─── */}
      <section className="sec-last">
        <div className="page-container">
          <div
            className="surface-card"
            style={{ padding: 'clamp(2.5rem, 5vw, 4.5rem)', position: 'relative', overflow: 'hidden' }}
          >
            <div className="glow-amber" style={{ top: '-30%', right: '-5%', width: '350px', height: '350px', opacity: 0.4 }} />
            <div style={{ position: 'relative', maxWidth: '580px' }}>
              <p className="eyebrow-line" style={{ marginBottom: '1.5rem' }}>Intel delivered directly</p>
              <h2 style={{ fontWeight: 900, fontSize: 'clamp(1.5rem, 3vw, 2.2rem)', letterSpacing: '-0.03em', textTransform: 'uppercase', color: 'white', marginBottom: '1rem' }}>Stay sharp.</h2>
              <p className="body-lg" style={{ marginBottom: 'clamp(1.5rem, 3vw, 2.5rem)', maxWidth: '440px' }}>Join founders and operators receiving our private strategic briefs — no noise, only signal.</p>
              <form style={{ display: 'flex', maxWidth: '480px' }} onSubmit={e => e.preventDefault()}>
                <input
                  type="email"
                  placeholder="your@email.com"
                  style={{
                    flex: 1,
                    background: 'var(--bg-elevated)',
                    border: '1px solid var(--border-subtle)',
                    borderRight: 'none',
                    padding: '0.9rem 1.25rem',
                    color: 'white',
                    fontSize: '0.88rem',
                    outline: 'none',
                    minWidth: 0,
                  }}
                  onFocus={e => (e.target.style.borderColor = 'rgba(252,175,59,0.45)')}
                  onBlur={e => (e.target.style.borderColor = 'var(--border-subtle)')}
                />
                <button type="submit" className="btn-primary" style={{ borderRadius: '0', flexShrink: 0 }}>Subscribe</button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
