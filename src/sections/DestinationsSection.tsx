import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionHeader from '../components/SectionHeader';
import VideoPanel from '../components/VideoPanel';

gsap.registerPlugin(ScrollTrigger);

const destinations = [
  {
    video: '/videos/dest-earth-orbit.mp4',
    name: 'EARTH ORBIT',
    description:
      'Witness sixteen sunrises per day from the Cupola observation module. The curvature of Earth rendered in impossible clarity.',
    transit: '4 HOURS',
  },
  {
    video: '/videos/dest-lunar-surface.mp4',
    name: 'LUNAR SURFACE',
    description:
      'Walk where twelve humans have walked before. The silence is absolute. The shadows are permanent.',
    transit: '3 DAYS',
  },
  {
    video: '/videos/dest-europa-station.mp4',
    name: 'EUROPA STATION',
    description:
      'Orbit Jupiter\'s ice moon from our deep-space research platform. Geysers erupting into the vacuum.',
    transit: '18 MONTHS',
  },
];

const stats = [
  { value: 847, label: 'ORBITS COMPLETED', suffix: '' },
  { value: 12400, label: 'NAUTICAL MILES TRAVELED', suffix: '' },
  { value: 98.7, label: 'MISSION SUCCESS RATE', suffix: '%' },
];

export default function DestinationsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const panelsRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const panels = panelsRef.current;
    const statsBar = statsRef.current;
    if (!section || !panels || !statsBar) return;

    const panelElements = panels.querySelectorAll('.dest-panel');

    // Panel entrance animations
    gsap.set(panelElements, { opacity: 0, scale: 1.05 });

    panelElements.forEach((panel, i) => {
      ScrollTrigger.create({
        trigger: panel,
        start: 'top 85%',
        once: true,
        onEnter: () => {
          gsap.to(panel, {
            opacity: 1,
            scale: 1,
            duration: 1.2,
            delay: i * 0.2,
            ease: 'power2.out',
          });
        },
      });
    });

    // Stats count-up
    const statNumbers = statsBar.querySelectorAll('.stat-number');

    ScrollTrigger.create({
      trigger: statsBar,
      start: 'top 85%',
      once: true,
      onEnter: () => {
        statNumbers.forEach((el, i) => {
          const target = stats[i].value;
          const isDecimal = target % 1 !== 0;
          const obj = { val: 0 };

          gsap.to(obj, {
            val: target,
            duration: 2,
            ease: 'power2.out',
            onUpdate: () => {
              if (isDecimal) {
                (el as HTMLElement).textContent = obj.val.toFixed(1) + stats[i].suffix;
              } else {
                (el as HTMLElement).textContent = Math.floor(obj.val).toLocaleString() + stats[i].suffix;
              }
            },
          });
        });
      },
    });

    return () => {
      ScrollTrigger.getAll().forEach((t) => {
        if (
          t.trigger &&
          (section.contains(t.trigger as Element) || t.trigger === statsBar)
        ) {
          t.kill();
        }
      });
    };
  }, []);

  return (
    <section id="destinations" ref={sectionRef} className="bg-void">
      <div className="max-w-[1280px] mx-auto px-[clamp(24px,5vw,80px)] pt-[120px] pb-[80px]">
        <SectionHeader
          eyebrow="DESTINATIONS"
          title="THREE WORLDS"
          subtitle="Each journey is a meditation on silence and scale."
        />
      </div>

      {/* Video panels */}
      <div ref={panelsRef}>
        {destinations.map((dest, i) => (
          <div key={dest.name} className="dest-panel">
            <VideoPanel
              videoSrc={dest.video}
              name={dest.name}
              description={dest.description}
              transit={dest.transit}
            />
            {i < destinations.length - 1 && (
              <div className="h-[1px]" style={{ background: 'rgba(176, 190, 197, 0.2)' }} />
            )}
          </div>
        ))}
      </div>

      {/* Stats bar */}
      <div ref={statsRef} className="bg-panel py-12">
        <div className="max-w-[1280px] mx-auto px-[clamp(24px,5vw,80px)] grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          {stats.map((stat) => (
            <div key={stat.label}>
              <p
                className="stat-number font-display font-black text-starlight"
                style={{
                  fontSize: 'clamp(36px, 5vw, 72px)',
                  letterSpacing: '0.08em',
                  lineHeight: 1.0,
                  fontVariantNumeric: 'tabular-nums',
                }}
              >
                0
              </p>
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-station-grey mt-2">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
