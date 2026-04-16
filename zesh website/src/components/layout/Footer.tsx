import { Link } from 'react-router-dom';

const cols = [
  {
    heading: 'Capabilities',
    links: [
      { label: 'SEO', href: '/services' }, { label: 'AEO', href: '/services' },
      { label: 'GEO', href: '/services' }, { label: 'Social Media', href: '/services' },
      { label: 'Lead Generation', href: '/services' }, { label: 'Web Development', href: '/services' },
      { label: 'Strategy & Consulting', href: '/services' },
    ],
  },
  {
    heading: 'Industries',
    links: [
      { label: 'B2B / SaaS', href: '/industries' }, { label: 'D2C / E-Commerce', href: '/industries' },
      { label: 'Healthcare', href: '/industries' }, { label: 'Real Estate', href: '/industries' },
      { label: 'AI & Technology', href: '/industries' }, { label: 'Education', href: '/industries' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'About', href: '/about' }, { label: 'Outcomes', href: '/success-stories' },
      { label: 'Blog', href: '/blog' }, { label: 'Contact', href: '/contact' },
    ],
  },
];

export function Footer() {
  return (
    <footer style={{ borderTop: '1px solid var(--border-subtle)', background: 'var(--bg-surface)' }}>
      <div className="page-container" style={{ paddingTop: 'clamp(3.5rem, 6vw, 5.5rem)', paddingBottom: 'clamp(2rem, 4vw, 3rem)' }}>
        {/* ─── Top columns ─── */}
        <div
          className="footer-grid"
          style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: 'clamp(2rem, 4vw, 4rem)', marginBottom: 'clamp(3rem, 5vw, 4.5rem)' }}
        >
          {/* Brand */}
          <div>
            <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1.5rem' }}>
              <div style={{ width: '1rem', height: '1rem', background: 'var(--accent-primary)', borderRadius: '2px', flexShrink: 0 }} />
              <span style={{ fontWeight: 900, color: 'white', textTransform: 'uppercase', letterSpacing: '0.22em', fontSize: '0.9rem' }}>Zesh</span>
            </Link>
            <p style={{ fontSize: '0.85rem', lineHeight: 1.82, color: 'var(--text-muted)', maxWidth: '275px', marginBottom: '2rem' }}>
              The execution partner for founders and growth teams who need more than just an agency — they need a system.
            </p>
            <a href="mailto:hello@zeshagency.com" className="footer-link" style={{ display: 'block', marginBottom: '0.4rem' }}>
              hello@zeshagency.com
            </a>
            <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', letterSpacing: '0.06em' }}>India · USA · Remote-first</p>
          </div>

          {/* Nav link columns */}
          {cols.map((col) => (
            <div key={col.heading}>
              <p className="eyebrow" style={{ marginBottom: '1.5rem', color: 'var(--text-muted)' }}>{col.heading}</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                {col.links.map((link) => (
                  <Link key={link.label} to={link.href} className="footer-link">{link.label}</Link>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* ─── Bottom bar ─── */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '1rem',
            paddingTop: '1.5rem',
            borderTop: '1px solid var(--border-subtle)',
          }}
        >
          <p style={{ fontSize: '0.72rem', color: 'var(--text-muted)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
            © {new Date().getFullYear()} Zesh Agency. All rights reserved.
          </p>
          <p style={{ fontSize: '0.72rem', color: 'var(--text-muted)', letterSpacing: '0.06em' }}>
            www.zeshagency.com
          </p>
        </div>
      </div>
    </footer>
  );
}
