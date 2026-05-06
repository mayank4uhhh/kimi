import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import AirlockButton from '../components/AirlockButton';

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLParagraphElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const label = labelRef.current;
    const title = titleRef.current;
    const subtitle = subtitleRef.current;
    const cta = ctaRef.current;
    const video = videoRef.current;
    if (!section || !label || !title || !subtitle || !cta || !video) return;

    // Autoplay video
    video.play().catch(() => {});

    // Split title into characters manually
    const text = title.textContent || '';
    title.innerHTML = '';
    const chars: HTMLSpanElement[] = [];
    for (const char of text) {
      const span = document.createElement('span');
      span.textContent = char;
      span.style.display = 'inline-block';
      span.style.opacity = '0';
      if (char === ' ') {
        span.style.width = '0.3em';
      }
      title.appendChild(span);
      chars.push(span);
    }

    // Entrance timeline
    const tl = gsap.timeline({ delay: 0.2 });

    tl.to(label, {
      opacity: 1,
      y: 0,
      duration: 1.2,
      ease: 'power3.out',
    });

    tl.to(
      chars,
      {
        opacity: 1,
        y: 0,
        duration: 1.5,
        stagger: 0.03,
        ease: 'power3.out',
      },
      0.6
    );

    tl.to(
      subtitle,
      {
        opacity: 1,
        y: 0,
        duration: 1.0,
        ease: 'power3.out',
      },
      1.2
    );

    tl.to(
      cta,
      {
        opacity: 1,
        scale: 1,
        duration: 0.8,
        ease: 'back.out(1.7)',
      },
      1.8
    );

    // Set initial states
    gsap.set(label, { opacity: 0, y: 20 });
    gsap.set(chars, { opacity: 0, y: 30 });
    gsap.set(subtitle, { opacity: 0, y: 15 });
    gsap.set(cta, { opacity: 0, scale: 0.5 });

    // Parallax on scroll
    const textElements = [label, title, subtitle, cta];
    const parallaxTl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top top',
        end: '50% top',
        scrub: true,
      },
    });

    parallaxTl.to(textElements, {
      y: -100,
      opacity: 0,
      ease: 'none',
    });

    // Video parallax (subtle)
    gsap.to(video, {
      y: '-15%',
      ease: 'none',
      scrollTrigger: {
        trigger: section,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      },
    });

    return () => {
      tl.kill();
      parallaxTl.kill();
      ScrollTrigger.getAll().forEach((t) => {
        if (t.trigger === section) t.kill();
      });
    };
  }, []);

  const handleCtaClick = () => {
    const target = document.querySelector('#destinations');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      className="relative w-full overflow-hidden"
      style={{ height: '100vh', minHeight: '100vh' }}
    >
      {/* Video background */}
      <video
        ref={videoRef}
        src="/videos/hero-approach.mp4"
        className="absolute inset-0 w-full h-full object-cover"
        preload="auto"
        muted
        loop
        playsInline
        aria-hidden="true"
      />

      {/* Overlay gradient */}
      <div
        className="absolute inset-0 z-[2]"
        style={{
          background:
            'linear-gradient(180deg, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.1) 40%, rgba(0,0,0,0.5) 100%)',
        }}
      />

      {/* Content */}
      <div className="absolute inset-0 z-10 flex flex-col items-center justify-center text-center px-6">
        <p
          ref={labelRef}
          className="font-mono text-xs uppercase tracking-[0.2em] text-station-grey mb-6"
        >
          COMMERCIAL ORBITAL DEPARTURES
        </p>
        <h1
          ref={titleRef}
          className="font-display font-black uppercase text-starlight"
          style={{
            fontSize: 'clamp(48px, 8vw, 120px)',
            letterSpacing: '0.35em',
            lineHeight: 1.0,
          }}
        >
          ODYSSEY BEYOND
        </h1>
        <p
          ref={subtitleRef}
          className="font-body uppercase text-station-grey mt-5"
          style={{
            fontSize: 'clamp(14px, 1.5vw, 20px)',
            letterSpacing: '0.25em',
            lineHeight: 1.4,
          }}
        >
          COMMERCIAL ORBITAL DEPARTURES — 2027
        </p>
        <div ref={ctaRef} className="mt-12">
          <AirlockButton onClick={handleCtaClick} />
        </div>
      </div>
    </section>
  );
}
