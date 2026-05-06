import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  className?: string;
}

export default function SectionHeader({ eyebrow, title, subtitle, className = '' }: SectionHeaderProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const elements = container.querySelectorAll('.sh-animate');

    gsap.set(elements, { opacity: 0, y: 30 });

    const trigger = ScrollTrigger.create({
      trigger: container,
      start: 'top 85%',
      once: true,
      onEnter: () => {
        gsap.to(elements, {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power3.out',
        });
      },
    });

    return () => {
      trigger.kill();
    };
  }, []);

  return (
    <div ref={containerRef} className={`text-center mb-20 ${className}`}>
      <p className="sh-animate font-mono text-xs uppercase tracking-[0.2em] text-station-grey mb-4">
        {eyebrow}
      </p>
      <h2 className="sh-animate font-display font-bold uppercase tracking-[0.25em] text-starlight"
        style={{ fontSize: 'clamp(32px, 5vw, 80px)', lineHeight: 1.05 }}>
        {title}
      </h2>
      {subtitle && (
        <p className="sh-animate font-body text-xl text-station-grey mt-4" style={{ letterSpacing: '0.02em' }}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
