import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import LazyVideo from '../components/LazyVideo';
import TelemetryReadout from '../components/TelemetryReadout';
import { useCountdown } from '../hooks/useCountdown';

gsap.registerPlugin(ScrollTrigger);

const telemetryData = [
  { label: 'SIGNAL STRENGTH', value: '-84 dBm', variant: 'default' as const },
  { label: 'ORBITAL VELOCITY', value: '7.66 km/s', variant: 'default' as const },
  { label: 'HULL TEMPERATURE', value: '-156 C', variant: 'default' as const },
  { label: 'LIFE SUPPORT', value: 'NOMINAL', variant: 'life-support' as const },
  { label: 'FUEL RESERVE', value: '94.2%', variant: 'fuel' as const },
  { label: 'STATION LINK', value: 'ACTIVE', variant: 'default' as const },
];

export default function MissionControlSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const countdownRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const dashboardRef = useRef<HTMLDivElement>(null);

  const targetDate = new Date('2027-07-20T02:56:00Z');
  const { days, hours, minutes, seconds, total } = useCountdown(targetDate);
  const [flash, setFlash] = useState(false);
  const prevSeconds = useRef(seconds);

  // CRT flash effect on second change
  useEffect(() => {
    if (seconds !== prevSeconds.current) {
      prevSeconds.current = seconds;
      setFlash(true);
      const timer = setTimeout(() => setFlash(false), 50);
      return () => clearTimeout(timer);
    }
  }, [seconds]);

  // Entrance animations
  useEffect(() => {
    const section = sectionRef.current;
    const countdown = countdownRef.current;
    const title = titleRef.current;
    const dashboard = dashboardRef.current;
    if (!section || !countdown || !title || !dashboard) return;

    const digitGroups = countdown.querySelectorAll('.digit-group');
    const titleElements = title.querySelectorAll('.mc-animate');

    gsap.set(digitGroups, { opacity: 0, y: 20 });
    gsap.set(titleElements, { opacity: 0, y: 30 });
    gsap.set(dashboard, { opacity: 0, y: 40 });

    ScrollTrigger.create({
      trigger: section,
      start: 'top 75%',
      once: true,
      onEnter: () => {
        gsap.to(digitGroups, {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
        });
        gsap.to(titleElements, {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
          delay: 0.3,
          ease: 'power3.out',
        });
        gsap.to(dashboard, {
          opacity: 1,
          y: 0,
          duration: 1.0,
          delay: 0.6,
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

  const pad = (n: number) => String(n).padStart(2, '0');

  const countdownGroups = [
    { value: pad(days), label: 'DAYS' },
    { value: pad(hours), label: 'HOURS' },
    { value: pad(minutes), label: 'MINUTES' },
    { value: pad(seconds), label: 'SECONDS' },
  ];

  return (
    <section
      id="mission-control"
      ref={sectionRef}
      className="relative bg-void"
      style={{ minHeight: '100vh' }}
    >
      {/* Video background */}
      <LazyVideo
        src="/videos/mission-control.mp4"
        className="absolute inset-0 w-full h-full object-cover"
        preload="none"
      />

      {/* Dark overlay */}
      <div className="absolute inset-0" style={{ background: 'rgba(0, 0, 0, 0.6)' }} />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-[clamp(24px,5vw,80px)] py-20">
        <div className="max-w-[900px] w-full text-center">
          {/* Countdown */}
          <div ref={countdownRef} className="flex items-center justify-center gap-4 md:gap-6 mb-16">
            {countdownGroups.map((group, i) => (
              <div key={group.label} className="flex items-center gap-4 md:gap-6">
                <div className="text-center">
                  <div
                    className={`digit-group font-mono text-starlight ${flash ? 'digit-flash' : ''}`}
                    style={{
                      fontSize: 'clamp(36px, 4vw, 64px)',
                      letterSpacing: '0.1em',
                      lineHeight: 1.0,
                      fontVariantNumeric: 'tabular-nums',
                    }}
                    aria-live="polite"
                  >
                    {total <= 0 ? '00' : group.value}
                  </div>
                  <p className="digit-group font-mono text-[11px] uppercase text-station-grey mt-2 tracking-[0.12em]">
                    {group.label}
                  </p>
                </div>
                {i < countdownGroups.length - 1 && (
                  <span className="font-mono text-station-grey self-start mt-2"
                    style={{ fontSize: 'clamp(36px, 4vw, 64px)' }}>
                    :
                  </span>
                )}
              </div>
            ))}
          </div>

          {/* Title block */}
          <div ref={titleRef}>
            <p className="mc-animate font-mono text-xs uppercase tracking-[0.2em] text-station-grey">
              MISSION CONTROL
            </p>
            <h2
              className="mc-animate font-display font-bold uppercase text-starlight mt-4"
              style={{
                fontSize: 'clamp(32px, 5vw, 80px)',
                letterSpacing: '0.25em',
                lineHeight: 1.05,
              }}
            >
              {total <= 0 ? 'T-MINUS ZERO' : 'THE COUNTDOWN'}
            </h2>
            <p className="mc-animate font-body text-lg text-station-grey mt-4 max-w-[600px] mx-auto leading-relaxed"
              style={{ letterSpacing: '0.02em' }}>
              {total <= 0
                ? 'Launch window has arrived. The next era of human spaceflight begins now.'
                : 'Launch Window: 20 July 2027, 02:56 UTC. The same moment, fifty-eight years later.'}
            </p>
          </div>

          {/* Dashboard */}
          <div
            ref={dashboardRef}
            className="bg-panel p-8 mt-16 max-w-[700px] mx-auto"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {telemetryData.map((item) => (
                <TelemetryReadout
                  key={item.label}
                  label={item.label}
                  value={item.value}
                  variant={item.variant}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
