import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const linkColumns = [
  {
    title: 'MISSION',
    links: ['Destinations', 'The Vessel', 'Training', 'Mission Control'],
  },
  {
    title: 'LEGAL',
    links: ['Terms', 'Privacy', 'Safety Protocol'],
  },
  {
    title: 'CONNECT',
    links: ['Instagram', 'X', 'YouTube'],
  },
];

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const footer = footerRef.current;
    if (!footer) return;

    const elements = footer.querySelectorAll('.footer-animate');
    gsap.set(elements, { opacity: 0, y: 20 });

    ScrollTrigger.create({
      trigger: footer,
      start: 'top 90%',
      once: true,
      onEnter: () => {
        gsap.to(elements, {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power2.out',
        });
      },
    });

    return () => {
      ScrollTrigger.getAll().forEach((t) => {
        if (t.trigger === footer) t.kill();
      });
    };
  }, []);

  return (
    <footer
      id="contact"
      ref={footerRef}
      className="bg-void"
      style={{
        padding: '80px clamp(24px, 5vw, 80px) 40px',
        borderTop: '1px solid rgba(176, 190, 197, 0.2)',
      }}
    >
      <div className="max-w-[1280px] mx-auto">
        {/* Top row */}
        <div className="footer-animate flex flex-col md:flex-row justify-between items-start gap-12">
          {/* Logo */}
          <div>
            <p className="font-display font-bold text-base uppercase tracking-[0.3em] text-starlight">
              ODYSSEY BEYOND
            </p>
          </div>

          {/* Link columns */}
          <div className="flex flex-wrap gap-12 md:gap-20">
            {linkColumns.map((col) => (
              <div key={col.title}>
                <p className="font-mono text-xs uppercase tracking-[0.12em] text-station-grey mb-4">
                  {col.title}
                </p>
                <ul className="space-y-2">
                  {col.links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        onClick={(e) => e.preventDefault()}
                        className="font-body text-sm text-station-grey hover:text-starlight transition-colors duration-300 leading-[2.2]"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom row */}
        <div className="footer-animate flex flex-col md:flex-row justify-between items-center mt-16 pt-8"
          style={{ borderTop: '1px solid rgba(176, 190, 197, 0.2)' }}>
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-station-grey">
            &copy; 2027 ODYSSEY BEYOND. ALL RIGHTS RESERVED.
          </p>
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-station-grey mt-4 md:mt-0">
            DESIGNED IN ORBIT
          </p>
        </div>
      </div>
    </footer>
  );
}
