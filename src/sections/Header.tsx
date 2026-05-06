import { useState, useEffect } from 'react';
import { useScrollDirection } from '../hooks/useScrollDirection';

const navLinks = [
  { label: 'DESTINATIONS', href: '#destinations' },
  { label: 'THE VESSEL', href: '#vessel' },
  { label: 'TRAINING', href: '#training' },
  { label: 'MISSION CONTROL', href: '#mission-control' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const scrollDirection = useScrollDirection();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const headerVisible = scrollDirection === 'up' || !scrolled;

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-[100] h-[72px] flex items-center justify-between transition-all duration-400"
        style={{
          padding: '0 clamp(24px, 5vw, 80px)',
          background: scrolled ? 'rgba(0, 0, 0, 0.85)' : 'transparent',
          backdropFilter: scrolled ? 'blur(8px)' : 'none',
          transform: headerVisible ? 'translateY(0)' : 'translateY(-72px)',
          transition: 'background 0.4s ease, backdrop-filter 0.4s ease, transform 0.4s ease',
        }}
      >
        {/* Logo */}
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="font-display font-bold text-sm uppercase tracking-[0.3em] text-starlight whitespace-nowrap"
        >
          ODYSSEY BEYOND
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="font-body font-medium text-[13px] uppercase tracking-[0.18em] text-station-grey hover:text-starlight transition-colors duration-300"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, '#contact')}
            className="font-body font-medium text-[13px] uppercase tracking-[0.18em] text-starlight border-b border-starlight hover:border-hal-red transition-colors duration-300 pb-0.5"
          >
            DEPARTURES
          </a>
        </nav>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-[6px] p-2"
          onClick={() => setMobileOpen(true)}
          aria-label="Open menu"
        >
          <span className="block w-6 h-[1px] bg-starlight" />
          <span className="block w-6 h-[1px] bg-starlight" />
          <span className="block w-6 h-[1px] bg-starlight" />
        </button>
      </header>

      {/* Mobile Menu Overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-[200] bg-void flex flex-col items-center justify-center"
          style={{ animation: 'fadeIn 0.3s ease' }}
        >
          <button
            className="absolute top-6 right-6 font-body text-xl text-starlight p-2"
            onClick={() => setMobileOpen(false)}
            aria-label="Close menu"
          >
            X
          </button>
          <nav className="flex flex-col items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="font-display font-bold text-2xl uppercase tracking-[0.2em] text-starlight"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              className="font-display font-bold text-2xl uppercase tracking-[0.2em] text-starlight"
            >
              DEPARTURES
            </a>
          </nav>
        </div>
      )}

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
      `}</style>
    </>
  );
}
