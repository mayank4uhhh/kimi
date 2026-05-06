import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionHeader from '../components/SectionHeader';
import TrainingCard from '../components/TrainingCard';

gsap.registerPlugin(ScrollTrigger);

const trainingPhases = [
  {
    video: '/videos/training-centrifuge.mp4',
    phase: 'PHASE 01',
    title: 'CENTRIFUGE',
    description:
      'High-G tolerance training in our 12-meter centrifuge. Learn to remain conscious at 6 Gs. Learn to think at 4 Gs.',
  },
  {
    video: '/videos/training-zerog.mp4',
    phase: 'PHASE 02',
    title: 'ZERO-G SIMULATION',
    description:
      'Parabolic flight sessions aboard our dedicated training aircraft. Twenty cycles of weightlessness per flight.',
  },
  {
    video: '/videos/training-suit.mp4',
    phase: 'PHASE 03',
    title: 'PRESSURE SUIT',
    description:
      'Custom-fitted launch and entry suit. Fourteen measurements. One perfect fit. Tested under vacuum.',
  },
];

export default function TrainingSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const cards = cardsRef.current;
    if (!section || !cards) return;

    const cardElements = cards.querySelectorAll('.training-card');
    gsap.set(cardElements, { opacity: 0, y: 60 });

    ScrollTrigger.create({
      trigger: cards,
      start: 'top 80%',
      once: true,
      onEnter: () => {
        gsap.to(cardElements, {
          opacity: 1,
          y: 0,
          duration: 1.0,
          stagger: 0.2,
          ease: 'power3.out',
        });
      },
    });

    return () => {
      ScrollTrigger.getAll().forEach((t) => {
        if (t.trigger === cards) t.kill();
      });
    };
  }, []);

  return (
    <section id="training" ref={sectionRef} className="bg-panel" style={{ padding: '120px 0' }}>
      <div className="max-w-[1280px] mx-auto px-[clamp(24px,5vw,80px)]">
        <SectionHeader
          eyebrow="TRAINING PROGRAM"
          title="PREPARATION"
          subtitle="Six weeks. Three phases. One-point perspective."
        />

        <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {trainingPhases.map((phase) => (
            <div key={phase.phase} className="training-card">
              <TrainingCard
                videoSrc={phase.video}
                phase={phase.phase}
                title={phase.title}
                description={phase.description}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
