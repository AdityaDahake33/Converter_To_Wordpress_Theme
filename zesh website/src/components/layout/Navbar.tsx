import { useState, useRef, useEffect } from 'react';
import { Menu, X, ChevronDown, ChevronRight } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const navStructure = [
  {
    label: 'Services',
    href: '/services',
    subItems: [
      { label: 'SEO', href: '/services' },
      { label: 'AEO', href: '/services' },
      { label: 'GEO', href: '/services' },
      { label: 'Local SEO', href: '/services' },
      { label: 'Social Media', href: '/services' },
      { label: 'Lead Generation', href: '/services' },
      { label: 'Web Development', href: '/services' },
      { label: 'Strategy & Consulting', href: '/services' },
    ]
  },
  {
    label: 'Industries',
    href: '/industries',
    subItems: [
      { label: 'B2B', href: '/industries' },
      { label: 'B2C', href: '/industries' },
      { label: 'D2C', href: '/industries' },
      { label: 'SaaS', href: '/industries' },
      { label: 'E-Commerce', href: '/industries' },
      { label: 'Healthcare', href: '/industries' },
      { label: 'Real Estate', href: '/industries' },
    ]
  },
  { label: 'Outcomes', href: '/success-stories' },
  { label: 'About', href: '/about' },
  { label: 'Blog', href: '/blog' },
];

export function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const location = useLocation();

  // Close dropdown on outside click
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      const target = e.target as HTMLElement;
      if (!target.closest('[data-nav-container]')) {
        setActiveDropdown(null);
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  // Close everything on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setActiveDropdown(null);
  }, [location.pathname]);

  return (
    <nav
      data-nav-container
      style={{
        position: 'fixed',
        width: '100%',
        zIndex: 100,
        top: 0,
        left: 0,
        padding: '1rem clamp(1.25rem, 4vw, 2.5rem)',
      }}
    >
      <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}>

        {/* ── Logo ── */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexShrink: 0 }}>
          <div style={{ width: '1.1rem', height: '1.1rem', background: 'var(--accent-primary)', borderRadius: '2px', flexShrink: 0 }} />
          <span style={{ fontSize: '0.95rem', fontWeight: 900, color: 'white', textTransform: 'uppercase', letterSpacing: '0.22em' }}>Zesh</span>
        </Link>

        {/* ── Desktop pill nav ── */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.125rem',
            padding: '0.35rem 0.5rem',
            background: 'rgba(22, 18, 12, 0.88)',
            border: '1px solid rgba(255,255,255,0.09)',
            borderRadius: '999px',
            backdropFilter: 'blur(24px)',
          }}
          className="hidden lg:flex"
        >
          {navStructure.map((item) => (
            <div key={item.label} style={{ position: 'relative' }}>
              {item.subItems ? (
                <>
                  <button
                    onClick={() => setActiveDropdown(activeDropdown === item.label ? null : item.label)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.3rem',
                      padding: '0.55rem 1.1rem',
                      borderRadius: '999px',
                      fontSize: '0.68rem',
                      fontWeight: 700,
                      letterSpacing: '0.14em',
                      textTransform: 'uppercase',
                      color: activeDropdown === item.label ? 'white' : 'var(--text-muted)',
                      background: activeDropdown === item.label ? 'rgba(255,255,255,0.08)' : 'transparent',
                      border: 'none',
                      cursor: 'pointer',
                      transition: 'color 180ms ease, background 180ms ease',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {item.label}
                    <ChevronDown
                      style={{
                        width: '0.7rem',
                        height: '0.7rem',
                        opacity: 0.5,
                        transition: 'transform 200ms ease',
                        transform: activeDropdown === item.label ? 'rotate(180deg)' : 'rotate(0deg)',
                      }}
                    />
                  </button>

                  {/* Dropdown — rendered outside the pill to avoid overflow:hidden clipping */}
                  {activeDropdown === item.label && (
                    <div
                      style={{
                        position: 'absolute',
                        top: 'calc(100% + 10px)',
                        left: '50%',
                        transform: 'translateX(-50%)',
                        width: '220px',
                        padding: '0.5rem',
                        background: 'rgba(18, 15, 9, 0.98)',
                        border: '1px solid rgba(255,255,255,0.1)',
                        borderRadius: '8px',
                        backdropFilter: 'blur(24px)',
                        boxShadow: '0 20px 60px rgba(0,0,0,0.75)',
                        zIndex: 200,
                      }}
                    >
                      {item.subItems.map((sub) => (
                        <Link
                          key={sub.label}
                          to={sub.href}
                          onClick={() => setActiveDropdown(null)}
                          style={{
                            display: 'block',
                            padding: '0.65rem 1rem',
                            fontSize: '0.68rem',
                            fontWeight: 700,
                            textTransform: 'uppercase',
                            letterSpacing: '0.14em',
                            color: 'var(--text-muted)',
                            borderRadius: '4px',
                            transition: 'color 150ms ease, background 150ms ease',
                          }}
                          onMouseEnter={e => {
                            (e.currentTarget as HTMLElement).style.color = 'white';
                            (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.05)';
                          }}
                          onMouseLeave={e => {
                            (e.currentTarget as HTMLElement).style.color = 'var(--text-muted)';
                            (e.currentTarget as HTMLElement).style.background = 'transparent';
                          }}
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <Link
                  to={item.href}
                  style={{
                    display: 'block',
                    padding: '0.55rem 1.1rem',
                    borderRadius: '999px',
                    fontSize: '0.68rem',
                    fontWeight: 700,
                    letterSpacing: '0.14em',
                    textTransform: 'uppercase',
                    color: location.pathname === item.href ? 'white' : 'var(--text-muted)',
                    background: location.pathname === item.href ? 'rgba(255,255,255,0.08)' : 'transparent',
                    transition: 'color 180ms ease, background 180ms ease',
                    whiteSpace: 'nowrap',
                  }}
                  onMouseEnter={e => {
                    if (location.pathname !== item.href) (e.currentTarget as HTMLElement).style.color = 'white';
                  }}
                  onMouseLeave={e => {
                    if (location.pathname !== item.href) (e.currentTarget as HTMLElement).style.color = 'var(--text-muted)';
                  }}
                >
                  {item.label}
                </Link>
              )}
            </div>
          ))}
        </div>

        {/* ── CTA ── */}
        <Link
          to="/contact"
          className="btn-primary hidden lg:inline-flex"
          style={{ padding: '0.65rem 1.5rem', fontSize: '0.68rem', letterSpacing: '0.14em' }}
        >
          Get in touch
        </Link>

        {/* ── Mobile toggle ── */}
        <button
          className="lg:hidden"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          style={{ padding: '0.5rem', color: 'var(--text-muted)', transition: 'color 150ms ease' }}
          onMouseEnter={e => ((e.currentTarget as HTMLElement).style.color = 'white')}
          onMouseLeave={e => ((e.currentTarget as HTMLElement).style.color = 'var(--text-muted)')}
        >
          {isMobileMenuOpen ? <X style={{ width: '1.25rem', height: '1.25rem' }} /> : <Menu style={{ width: '1.25rem', height: '1.25rem' }} />}
        </button>
      </div>

      {/* ── Mobile menu ── */}
      {isMobileMenuOpen && (
        <div
          style={{
            position: 'absolute',
            top: 'calc(100% + 0.5rem)',
            left: 'clamp(1rem, 4vw, 2rem)',
            right: 'clamp(1rem, 4vw, 2rem)',
            background: 'rgba(18, 15, 9, 0.98)',
            border: '1px solid rgba(255,255,255,0.09)',
            borderRadius: '8px',
            backdropFilter: 'blur(24px)',
            boxShadow: '0 24px 64px rgba(0,0,0,0.8)',
            maxHeight: '75vh',
            overflowY: 'auto',
          }}
        >
          <div style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column' }}>
            {navStructure.map((item) => (
              <div key={item.label} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                {item.subItems ? (
                  <div>
                    <button
                      onClick={() => setActiveDropdown(activeDropdown === item.label ? null : item.label)}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        width: '100%',
                        padding: '1rem 0',
                        fontSize: '0.72rem',
                        fontWeight: 800,
                        textTransform: 'uppercase',
                        letterSpacing: '0.16em',
                        color: 'white',
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                      }}
                    >
                      {item.label}
                      <ChevronRight
                        style={{
                          width: '1rem',
                          height: '1rem',
                          color: activeDropdown === item.label ? 'var(--accent-primary)' : 'var(--text-muted)',
                          transform: activeDropdown === item.label ? 'rotate(90deg)' : 'rotate(0deg)',
                          transition: 'transform 200ms ease, color 200ms ease',
                        }}
                      />
                    </button>
                    {activeDropdown === item.label && (
                      <div style={{ paddingBottom: '0.75rem', paddingLeft: '1rem', borderLeft: '1px solid rgba(252,175,59,0.3)', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                        {item.subItems.map(sub => (
                          <Link
                            key={sub.label}
                            to={sub.href}
                            style={{ padding: '0.5rem 0', fontSize: '0.68rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.14em', color: 'var(--text-muted)', transition: 'color 150ms ease' }}
                            onMouseEnter={e => ((e.currentTarget as HTMLElement).style.color = 'var(--accent-primary)')}
                            onMouseLeave={e => ((e.currentTarget as HTMLElement).style.color = 'var(--text-muted)')}
                          >
                            {sub.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    to={item.href}
                    style={{ display: 'block', padding: '1rem 0', fontSize: '0.72rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.16em', color: 'white', transition: 'color 150ms ease' }}
                    onMouseEnter={e => ((e.currentTarget as HTMLElement).style.color = 'var(--accent-primary)')}
                    onMouseLeave={e => ((e.currentTarget as HTMLElement).style.color = 'white')}
                  >
                    {item.label}
                  </Link>
                )}
              </div>
            ))}
            <Link to="/contact" className="btn-primary" style={{ marginTop: '1.25rem', textAlign: 'center', justifyContent: 'center' }}>
              Get in touch
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
