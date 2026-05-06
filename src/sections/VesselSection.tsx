import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import LazyVideo from '../components/LazyVideo';

gsap.registerPlugin(ScrollTrigger);

const specs = [
  { label: 'LENGTH', value: '42 METERS' },
  { label: 'CREW CAPACITY', value: '6 PASSENGERS' },
  { label: 'ORBITAL PERIOD', value: '90 MINUTES' },
  { label: 'THRUST', value: 'ION PROPULSION' },
];

const interiorVideos = [
  { src: '/videos/vessel-water.mp4', alt: 'Zero-G water droplets' },
  { src: '/videos/vessel-observation.mp4', alt: 'Observation deck' },
  { src: '/videos/vessel-corridor.mp4', alt: 'Station corridor' },
];

export default function VesselSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const videoColRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const videoCol = videoColRef.current;
    const content = contentRef.current;
    if (!section || !videoCol || !content) return;

    // Video column slide-in
    gsap.set(videoCol, { opacity: 0, x: -60 });
    ScrollTrigger.create({
      trigger: section,
      start: 'top 80%',
      once: true,
      onEnter: () => {
        gsap.to(videoCol, {
          opacity: 1,
          x: 0,
          duration: 1.0,
          ease: 'power3.out',
        });
      },
    });

    // Content stagger
    const contentElements = content.querySelectorAll('.vessel-animate');
    gsap.set(contentElements, { opacity: 0, y: 40 });

    ScrollTrigger.create({
      trigger: section,
      start: 'top 70%',
      once: true,
      onEnter: () => {
        gsap.to(contentElements, {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.12,
          ease: 'power3.out',
        });
      },
    });

    return () => {
      ScrollTrigger.getAll().forEach((t) => {
        if (t.trigger === section) t.kill();
      });
    };
  }, []);

  return (
    <section
      id="vessel"
      ref={sectionRef}
      className="bg-void"
      style={{ minHeight: '100vh' }}
    >
      <div className="flex flex-col md:flex-row" style={{ minHeight: '100vh' }}>
        {/* Video column - 55% */}
        <div
          ref={videoColRef}
          className="w-full md:w-[55%] relative"
          style={{ minHeight: '50vh', borderRight: '1px solid rgba(176, 190, 197, 0.2)' }}
        >
          <LazyVideo
            src="/videos/vessel-exterior.mp4"
            className="absolute inset-0 w-full h-full object-cover"
            preload="none"
          />
        </div>

        {/* Content column - 45% */}
        <div
          ref={contentRef}
          className="w-full md:w-[45%] flex flex-col justify-center"
          style={{ padding: '80px clamp(24px, 5vw, 80px)' }}
        >
          <p className="vessel-animate font-mono text-xs uppercase tracking-[0.2em] text-station-grey">
            THE VESSEL
          </p>
          <h2
            className="vessel-animate font-display font-bold uppercase text-starlight mt-4"
            style={{
              fontSize: 'clamp(32px, 4vw, 64px)',
              letterSpacing: '0.25em',
              lineHeight: 1.05,
            }}
          >
            STATION ONE
          </h2>
          <p className="vessel-animate font-body text-lg text-station-grey leading-relaxed mt-6 max-w-[480px]"
            style={{ letterSpacing: '0.02em' }}>
            Our first-generation orbital platform. Four private quarters. A zero-gravity
            arboretum. An observation deck with Earth filling the entire viewport. Every
            surface is white. Every edge is precision-milled.
          </p>

          {/* Specs */}
          <div className="vessel-animate mt-12">
            {specs.map((spec, i) => (
              <div
                key={spec.label}
                className="flex justify-between items-center py-4"
                style={{
                  borderBottom:
                    i < specs.length - 1 ? '1px solid rgba(176, 190, 197, 0.2)' : 'none',
                }}
              >
                <span className="font-mono text-xs uppercase tracking-[0.12em] text-station-grey">
                  {spec.label}
                </span>
                <span className="font-body font-medium text-base text-starlight">
                  {spec.value}
                </span>
              </div>
            ))}
          </div>

          {/* Interior thumbnails */}
          <div className="vessel-animate flex gap-4 mt-12">
            {interiorVideos.map((video) => (
              <div
                key={video.src}
                className="flex-1 overflow-hidden"
                style={{ aspectRatio: '4/3', maxHeight: '120px' }}
              >
                <LazyVideo
                  src={video.src}
                  className="w-full h-full object-cover"
                  preload="none"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
