import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useEffect, useRef, useState } from 'react';

const servicesTable = [
  { label: 'Marketing', desc: 'Full-funnel digital marketing to reach your audience and fill your pipeline without the overwhelm.' },
  { label: 'Technology', desc: 'Custom reporting and proprietary intelligence — machine learning strategy to dominate your space.' },
  { label: 'Difference', desc: "We integrate seamlessly across every arm of your business, driving profound impact without creating more work." },
  { label: 'Growth', desc: 'We give our clients every competitive advantage. In the biz and a concrete path to leveling up every year.' },
];

const services = [
  { title: 'SEO & AEO', tag: 'Search', desc: 'Organic dominance across traditional and AI-driven search surfaces.' },
  { title: 'Performance Media', tag: 'Paid', desc: 'High-conversion paid campaigns across Meta, Google, and programmatic.' },
  { title: 'Web & Tech', tag: 'Build', desc: 'Editorial-grade websites and marketing infrastructure built to convert.' },
  { title: 'Brand Strategy', tag: 'Creative', desc: 'Sharp positioning, identity systems, and campaign narratives.' },
];

const caseStudies = [
  {
    num: '01',
    client: 'D2C Beauty Brand',
    category: 'Brand + Social + Web',
    title: 'Reframed identity and rebuilt the storefront around conversion.',
    result: '+38% Purchase Intent',
    desc: 'Aligned visual system and content — reducing CAC by 22% in 90 days.',
  },
  {
    num: '02',
    client: 'B2B SaaS Company',
    category: 'SEO + Content Strategy',
    title: 'Turned a generic product site into an operator-facing narrative.',
    result: '+44% Organic Reach',
    desc: 'Restructured landing pages and published 40 authoritative articles to dominate targeted SERPs.',
  },
];

const whyUs = [
  { label: 'Brand', desc: 'We bring brands to life through boundary-pushing visual strategies, clever copy, and world-class digital execution that provides best-in-class market presence.' },
  { label: 'Social', desc: 'Social media and content, when harnessed correctly, becomes one of the most powerful tools in your growth arsenal. We\'re here to activate that potential at scale.' },
  { label: 'Production', desc: 'We\'ve worked with globally recognised brands to produce stunning video, film, and photo campaigns that cut through noise and drive real engagement.' },
  { label: 'Analytics', desc: 'Data-driven decisions at every stage. We track, measure, and ruthlessly optimize every channel to ensure maximum ROI and compounding growth.' },
];

const stats = [
  { num: '7+', label: 'Years of market experience' },
  { num: '120+', label: 'Brands grown globally' },
  { num: '4.9★', label: 'Client satisfaction score' },
  { num: '91%', label: 'Client retention rate' },
];

const testimonials = [
  { quote: 'Straightforward, committed, and reliable. The team keeps the work outcome-focused at all times. Rare quality.', author: 'Founder', role: 'Consumer Brand' },
  { quote: 'They combine creativity with practical digital understanding. That combination is genuinely rare in this industry.', author: 'CEO', role: 'Technology Company' },
  { quote: 'Zesh didn\'t just run our campaigns — they rebuilt our entire marketing architecture. Incredible results.', author: 'CMO', role: 'SaaS Platform' },
];

export function Home() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handle = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handle);
    return () => window.removeEventListener('mousemove', handle);
  }, []);

  return (
    <div style={{ overflowX: 'hidden' }}>

      {/* ============================================================
          1. HERO
      ============================================================ */}
      <section ref={heroRef} className="hero-pad" style={{ position: 'relative', overflow: 'hidden', minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        {/* Primary glow */}
        <div className="glow-amber" style={{ top: '-10%', left: '40%', width: '900px', height: '700px', opacity: 0.9 }} />
        {/* Interactive mouse-follow glow */}
        <div
          className="glow-dark"
          style={{
            top: `calc(${mousePos.y * 0.04}px - 100px)`,
            left: `calc(${mousePos.x * 0.02}px + 5%)`,
            width: '600px',
            height: '500px',
            opacity: 0.6,
            transition: 'top 1.2s ease, left 1.2s ease',
          }}
        />

        <div className="page-container" style={{ position: 'relative', zIndex: 1 }}>
          <p className="eyebrow-line" style={{ marginBottom: '2.5rem' }}>About our approach to work</p>

          <h1 className="display-hero" style={{ maxWidth: '860px', marginBottom: '2rem' }}>
            Marketing that<br />
            <span style={{ color: 'var(--accent-primary)' }}>moves the needle.</span>
          </h1>

          <p className="body-lg" style={{ maxWidth: '500px', marginBottom: '3rem', fontSize: '1.05rem' }}>
            Zesh is the execution partner for founders and growth teams who need more than just an agency — they need a full system.
          </p>

          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '5rem' }}>
            <Link to="/services" className="btn-primary">Our Services</Link>
            <Link to="/contact" className="btn-secondary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              Contact us <ArrowRight style={{ width: '1rem', height: '1rem' }} />
            </Link>
          </div>

          {/* ─── About / Services 4-column table ─── */}
          <div
            className="grid-table pg-col-4"
            style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)' }}
          >
            {servicesTable.map((s) => (
              <div key={s.label} className="grid-cell" style={{ padding: 'clamp(1.5rem, 3vw, 2.5rem)' }}>
                <p className="eyebrow" style={{ marginBottom: '1.25rem', color: 'var(--accent-primary)', opacity: 0.7 }}>{s.label}</p>
                <div style={{ width: '1.75rem', height: '1.5px', background: 'var(--accent-primary)', marginBottom: '1.5rem', opacity: 0.35 }} />
                <p className="body-sm">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          2. WHAT WE DO — Capability Cards
      ============================================================ */}
      <section className="sec">
        <div className="page-container">
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: '2rem', marginBottom: '3rem' }}>
            <div>
              <p className="eyebrow-line" style={{ marginBottom: '1.25rem' }}>Our capabilities</p>
              <h2 className="section-heading">What we <span style={{ color: 'var(--accent-primary)' }}>do</span></h2>
            </div>
            <Link to="/services" className="btn-secondary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              View all services <ArrowRight style={{ width: '0.9rem', height: '0.9rem' }} />
            </Link>
          </div>

          <div
            className="grid-table pg-col-4"
            style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)' }}
          >
            {services.map((svc, i) => (
              <Link
                key={svc.title}
                to="/services"
                className="grid-cell"
                style={{ padding: 'clamp(1.75rem, 3vw, 2.75rem)', display: 'flex', flexDirection: 'column', minHeight: '220px', justifyContent: 'space-between' }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <p className="label-mono" style={{ color: 'var(--accent-primary)' }}>0{i + 1}</p>
                  <ArrowUpRight style={{ width: '1rem', height: '1rem', color: 'var(--text-muted)', flexShrink: 0 }} />
                </div>
                <div>
                  <p className="label-mono" style={{ marginBottom: '0.6rem', color: 'var(--text-muted)' }}>{svc.tag}</p>
                  <h3 style={{ fontWeight: 800, fontSize: 'clamp(1rem, 2vw, 1.3rem)', color: 'white', letterSpacing: '-0.01em', marginBottom: '0.75rem' }}>{svc.title}</h3>
                  <p className="body-sm">{svc.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          3. HOW WE WORK — Venn Circles
      ============================================================ */}
      <section className="sec" style={{ position: 'relative', overflow: 'hidden' }}>
        <div className="glow-dark" style={{ top: '5%', left: '30%', width: '700px', height: '700px', opacity: 0.8 }} />
        <div className="page-container" style={{ position: 'relative', zIndex: 1 }}>
          <p className="eyebrow-line" style={{ marginBottom: 'clamp(2rem, 5vw, 4rem)' }}>Process</p>
          <h2 className="section-heading" style={{ marginBottom: 'clamp(3rem, 6vw, 5rem)' }}>
            HOW WE<br />WORK
          </h2>

          {/* Overlapping circles container */}
          <div
            className="venn-wrap"
            style={{ display: 'flex', alignItems: 'center', position: 'relative' }}
          >
            {[
              { label: 'Strategy', num: '01', desc: 'Market insight & positioning frameworks built around your specific competitive context.' },
              { label: 'Creative', num: '02', desc: 'Brand systems, campaign narratives, and content that actually cuts through.' },
              { label: 'Support', num: '03', desc: 'Ongoing execution, reporting, and iteration — we stay until the goal is hit.' },
            ].map((circle, i) => (
              <Link
                to="/services"
                key={circle.label}
                className="venn-circle"
                style={{
                  marginLeft: i > 0 ? 'clamp(-60px, -8vw, -90px)' : '0',
                  alignItems: 'center',
                  justifyContent: 'center',
                  textAlign: 'center',
                }}
              >
                <p className="label-mono" style={{ color: 'var(--accent-primary)', marginBottom: '0.6rem' }}>{circle.num}</p>
                <h3 style={{ fontWeight: 800, fontSize: 'clamp(1.2rem, 2.5vw, 1.7rem)', color: 'white', letterSpacing: '-0.02em', marginBottom: '0.6rem' }}>
                  {circle.label}
                </h3>
                <p className="body-sm" style={{ fontSize: '0.75rem', lineHeight: 1.65, maxWidth: '80%' }}>{circle.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          4. PORTFOLIO / OUTCOMES
      ============================================================ */}
      <section className="sec">
        <div className="page-container">
          {/* Header row */}
          <div
            style={{
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '2rem',
              borderBottom: '1px solid var(--border-subtle)',
              paddingBottom: 'clamp(1.5rem, 3vw, 2.5rem)',
              marginBottom: 'clamp(2rem, 4vw, 3.5rem)',
            }}
          >
            <div>
              <p className="eyebrow-line" style={{ marginBottom: '1.25rem' }}>Selected work</p>
              <h2 className="section-heading">PORTFOLIO</h2>
            </div>
            <p className="body-lg" style={{ maxWidth: '340px', textAlign: 'right', fontSize: '0.88rem' }}>
              Helping clients become more efficient in selling by creating smart, high-performing content systems.
            </p>
          </div>

          {/* Case study cards */}
          <div
            className="pg-col-2"
            style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1px', background: 'var(--border-subtle)' }}
          >
            {caseStudies.map((c) => (
              <Link key={c.num} to="/success-stories" className="portfolio-card" style={{ padding: 'clamp(1.75rem, 3.5vw, 3rem)' }}>
                <p className="label-mono" style={{ marginBottom: 'clamp(1.5rem, 3vw, 2.5rem)' }}>{c.num}</p>
                {/* Visual placeholder with warm glow */}
                <div
                  style={{
                    height: 'clamp(160px, 20vw, 240px)',
                    background: 'radial-gradient(ellipse at 50% 65%, rgba(252,175,59,0.28) 0%, rgba(130,60,0,0.32) 40%, rgba(14,10,4,0.85) 80%)',
                    marginBottom: 'clamp(1.5rem, 3vw, 2.5rem)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    position: 'relative',
                    overflow: 'hidden',
                  }}
                >
                  <ArrowUpRight style={{ width: '2rem', height: '2rem', color: 'rgba(255,255,255,0.15)' }} />
                </div>
                <p className="eyebrow" style={{ color: 'var(--accent-primary)', marginBottom: '0.6rem' }}>{c.category}</p>
                <h3 style={{ fontWeight: 800, fontSize: 'clamp(1rem, 2vw, 1.3rem)', color: 'white', letterSpacing: '-0.01em', marginBottom: '0.75rem', lineHeight: 1.2 }}>{c.title}</h3>
                <p className="body-sm" style={{ marginBottom: '1.5rem' }}>{c.desc}</p>
                <p style={{ fontWeight: 900, fontSize: 'clamp(1rem, 2vw, 1.3rem)', color: 'var(--accent-primary)', letterSpacing: '-0.02em' }}>{c.result}</p>
              </Link>
            ))}
          </div>

          <div style={{ display: 'flex', marginTop: '2.5rem' }}>
            <Link to="/success-stories" className="btn-secondary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              View all outcomes <ArrowRight style={{ width: '0.9rem', height: '0.9rem' }} />
            </Link>
          </div>
        </div>
      </section>

      {/* ============================================================
          5. WHY CHOOSE ZESH
      ============================================================ */}
      <section className="sec">
        <div className="page-container">
          <div
            className="why-grid"
            style={{ display: 'grid', gridTemplateColumns: '360px 1fr', gap: 'clamp(3rem, 6vw, 6rem)', alignItems: 'start' }}
          >
            {/* Sticky title */}
            <div style={{ position: 'sticky', top: '6rem' }}>
              <p className="eyebrow-line" style={{ marginBottom: '1.5rem' }}>Why us</p>
              <h2 className="section-heading" style={{ marginBottom: '1.5rem' }}>
                WHY CHOOSE<br />
                <span style={{ color: 'var(--accent-primary)' }}>ZESH?</span>
              </h2>
              <p className="body-sm" style={{ lineHeight: 1.8 }}>
                We don't just execute campaigns. We build durable, scalable systems that compound over time.
              </p>
            </div>

            {/* Items */}
            <div>
              {whyUs.map((item, i) => (
                <div
                  key={item.label}
                  style={{
                    display: 'flex',
                    gap: 'clamp(1rem, 3vw, 2rem)',
                    padding: 'clamp(1.5rem, 3vw, 2.25rem) 0',
                    borderBottom: '1px solid var(--border-subtle)',
                    alignItems: 'flex-start',
                    transition: 'background 300ms ease',
                  }}
                  onMouseEnter={e => (e.currentTarget.style.background = 'rgba(252,175,59,0.03)')}
                  onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
                >
                  <div className="why-dot" style={{ marginTop: '0.25rem', opacity: 0.65 + i * 0.1 }} />
                  <div>
                    <p style={{ fontWeight: 800, fontSize: '0.72rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'white', marginBottom: '0.75rem' }}>
                      {item.label}
                    </p>
                    <p className="body-sm" style={{ lineHeight: 1.85 }}>{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          6. PROOF NUMBERS
      ============================================================ */}
      <section className="sec">
        <div className="page-container">
          <p className="eyebrow-line" style={{ marginBottom: 'clamp(2rem, 4vw, 3.5rem)' }}>In numbers</p>
          <div
            className="grid-table stats-grid"
            style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)' }}
          >
            {stats.map((s) => (
              <div key={s.num} className="grid-cell" style={{ padding: 'clamp(2rem, 4vw, 3.5rem) clamp(1.5rem, 3vw, 2.5rem)' }}>
                <p style={{ fontWeight: 900, fontSize: 'clamp(2.5rem, 5vw, 4rem)', lineHeight: 1, color: 'var(--accent-primary)', letterSpacing: '-0.04em', marginBottom: '0.75rem' }}>
                  {s.num}
                </p>
                <p className="eyebrow">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          7. TESTIMONIALS
      ============================================================ */}
      <section className="sec">
        <div className="page-container">
          <p className="eyebrow-line" style={{ marginBottom: 'clamp(2rem, 4vw, 3.5rem)' }}>What clients say</p>
          <div
            className="grid-table pg-col-3"
            style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)' }}
          >
            {testimonials.map((t, i) => (
              <div key={i} className="grid-cell" style={{ padding: 'clamp(1.75rem, 3.5vw, 3rem)' }}>
                <p style={{ fontSize: 'clamp(0.95rem, 1.5vw, 1.05rem)', lineHeight: 1.8, color: 'var(--text-secondary)', marginBottom: '2rem', fontStyle: 'italic' }}>
                  "{t.quote}"
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)', flexShrink: 0 }} />
                  <div>
                    <p style={{ fontWeight: 700, fontSize: '0.8rem', color: 'white' }}>{t.author}</p>
                    <p style={{ fontSize: '0.72rem', color: 'var(--text-muted)', letterSpacing: '0.04em' }}>{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          8. CTA
      ============================================================ */}
      <section className="sec-last" style={{ paddingTop: 'clamp(5rem, 9vw, 7rem)' }}>
        <div className="page-container">
          <div
            className="surface-card"
            style={{
              padding: 'clamp(3rem, 6vw, 6rem)',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <div className="glow-amber" style={{ top: '-30%', right: '-10%', width: '500px', height: '500px', opacity: 0.5 }} />
            <div style={{ position: 'relative', zIndex: 1, maxWidth: '620px' }}>
              <p className="eyebrow-line" style={{ marginBottom: '2rem' }}>Ready to start</p>
              <h2 className="section-heading" style={{ marginBottom: '1.5rem' }}>
                Let's build something<br />that performs.
              </h2>
              <p className="body-lg" style={{ marginBottom: 'clamp(2rem, 4vw, 3rem)' }}>
                Whether you need a full strategic teardown or a high-velocity digital build — we have the operators ready.
              </p>
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                <Link to="/contact" className="btn-primary">Schedule a call</Link>
                <a href="mailto:hello@zeshagency.com" className="btn-secondary">hello@zeshagency.com</a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
