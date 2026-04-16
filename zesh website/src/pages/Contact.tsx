import { ArrowRight } from 'lucide-react';

export function Contact() {
  return (
    <div>
      {/* ─── Hero ─── */}
      <section
        className="hero-pad"
        style={{ position: 'relative', overflow: 'hidden', minHeight: '52vh', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}
      >
        <div className="glow-amber" style={{ top: '-5%', left: '35%', width: '700px', height: '500px', opacity: 0.7 }} />
        <div className="page-container" style={{ position: 'relative', zIndex: 1 }}>
          <p className="eyebrow-line" style={{ marginBottom: '2rem' }}>Get in touch</p>
          <h1 className="display-hero" style={{ maxWidth: '680px', marginBottom: '2rem' }}>
            Start the <span style={{ color: 'var(--accent-primary)' }}>conversation.</span>
          </h1>
          <p className="body-lg" style={{ maxWidth: '460px' }}>
            Whether you need a full strategic teardown or a high-velocity digital build — we have the operators ready to execute.
          </p>
        </div>
      </section>

      {/* ─── Contact Grid ─── */}
      <section className="sec-last">
        <div className="page-container">
          <div
            className="contact-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1.6fr',
              borderTop: '1px solid var(--border-subtle)',
              borderLeft: '1px solid var(--border-subtle)',
            }}
          >
            {/* ── Info Panel ── */}
            <div
              style={{
                borderRight: '1px solid var(--border-subtle)',
                borderBottom: '1px solid var(--border-subtle)',
                padding: 'clamp(2.5rem, 5vw, 5rem)',
                background: 'var(--bg-surface)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '3rem',
              }}
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'clamp(2rem, 4vw, 3rem)' }}>
                <div>
                  <p className="eyebrow" style={{ marginBottom: '0.75rem', color: 'var(--accent-primary)' }}>Email</p>
                  <a href="mailto:hello@zeshagency.com" style={{ fontWeight: 700, fontSize: 'clamp(0.95rem, 1.5vw, 1.1rem)', color: 'white', transition: 'color 200ms ease' }}
                    onMouseEnter={e => (e.currentTarget.style.color = 'var(--accent-primary)')}
                    onMouseLeave={e => (e.currentTarget.style.color = 'white')}
                  >
                    hello@zeshagency.com
                  </a>
                </div>
                <div style={{ width: '100%', height: '1px', background: 'var(--border-subtle)' }} />
                <div>
                  <p className="eyebrow" style={{ marginBottom: '0.75rem', color: 'var(--accent-primary)' }}>Operating Hubs</p>
                  <p style={{ fontWeight: 600, fontSize: '1rem', color: 'white', marginBottom: '0.25rem' }}>India · USA</p>
                  <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Remote-first operations</p>
                </div>
                <div style={{ width: '100%', height: '1px', background: 'var(--border-subtle)' }} />
                <div>
                  <p className="eyebrow" style={{ marginBottom: '0.75rem' }}>Response time</p>
                  <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.8 }}>
                    Every inquiry receives a substantive response within 24 hours — not just an auto-reply. Discovery calls include a complimentary audit.
                  </p>
                </div>
              </div>

              {/* Highlight block */}
              <div
                style={{
                  padding: '1.5rem',
                  background: 'rgba(252,175,59,0.07)',
                  border: '1px solid rgba(252,175,59,0.2)',
                }}
              >
                <p className="eyebrow" style={{ color: 'var(--accent-primary)', marginBottom: '0.5rem' }}>Response guarantee</p>
                <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.75 }}>
                  We respond to every qualified inquiry — so ask the tough question you haven't asked your current agency.
                </p>
              </div>
            </div>

            {/* ── Form ── */}
            <div
              style={{
                borderRight: '1px solid var(--border-subtle)',
                borderBottom: '1px solid var(--border-subtle)',
                padding: 'clamp(2.5rem, 5vw, 5rem)',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              <div className="glow-amber" style={{ top: '-20%', right: '-10%', width: '350px', height: '350px', opacity: 0.35 }} />
              <p className="eyebrow-line" style={{ marginBottom: 'clamp(2rem, 4vw, 3.5rem)', position: 'relative' }}>Initialize Session</p>
              <form
                style={{ display: 'flex', flexDirection: 'column', gap: 'clamp(1.5rem, 3vw, 2.5rem)', position: 'relative' }}
                onSubmit={e => e.preventDefault()}
              >
                {[
                  { id: 'name', label: 'Full Name / Brand', placeholder: 'Your name or company' },
                  { id: 'email', label: 'Work Email', inputType: 'email', placeholder: 'founder@company.com' },
                ].map(field => (
                  <div key={field.id}>
                    <p className="eyebrow" style={{ marginBottom: '0.85rem' }}>{field.label}</p>
                    <input
                      id={field.id}
                      type={field.inputType || 'text'}
                      placeholder={field.placeholder}
                      style={{
                        width: '100%',
                        background: 'var(--bg-elevated)',
                        border: '1px solid var(--border-subtle)',
                        padding: '0.95rem 1.2rem',
                        color: 'white',
                        fontSize: '0.9rem',
                        outline: 'none',
                        transition: 'border-color 200ms ease',
                        borderRadius: '2px',
                      }}
                      onFocus={e => (e.target.style.borderColor = 'rgba(252,175,59,0.5)')}
                      onBlur={e => (e.target.style.borderColor = 'var(--border-subtle)')}
                    />
                  </div>
                ))}
                <div>
                  <p className="eyebrow" style={{ marginBottom: '0.85rem' }}>Objective / Bottleneck</p>
                  <textarea
                    rows={4}
                    placeholder="Describe your current challenge and what success looks like in 90 days..."
                    style={{
                      width: '100%',
                      background: 'var(--bg-elevated)',
                      border: '1px solid var(--border-subtle)',
                      padding: '0.95rem 1.2rem',
                      color: 'white',
                      fontSize: '0.9rem',
                      outline: 'none',
                      resize: 'none',
                      lineHeight: 1.75,
                      transition: 'border-color 200ms ease',
                      borderRadius: '2px',
                    }}
                    onFocus={e => (e.target.style.borderColor = 'rgba(252,175,59,0.5)')}
                    onBlur={e => (e.target.style.borderColor = 'var(--border-subtle)')}
                  />
                </div>
                <div style={{ paddingTop: '0.5rem' }}>
                  <button type="submit" className="btn-primary" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                    Send message <ArrowRight style={{ width: '1rem', height: '1rem' }} />
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
