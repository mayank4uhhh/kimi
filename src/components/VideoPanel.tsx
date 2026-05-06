import { useRef, useCallback } from 'react';
import LazyVideo from './LazyVideo';

interface VideoPanelProps {
  videoSrc: string;
  name: string;
  description: string;
  transit: string;
}

export default function VideoPanel({ videoSrc, name, description, transit }: VideoPanelProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const rafRef = useRef<number>(0);
  const currentRate = useRef(1);

  const lerpRate = useCallback((target: number) => {
    const lerp = (start: number, end: number, factor: number) => start + (end - start) * factor;

    const step = () => {
      currentRate.current = lerp(currentRate.current, target, 0.05);
      if (videoRef.current) {
        videoRef.current.playbackRate = currentRate.current;
      }
      if (Math.abs(currentRate.current - target) > 0.01) {
        rafRef.current = requestAnimationFrame(step);
      }
    };

    cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(step);
  }, []);

  const handleMouseEnter = () => lerpRate(1.2);
  const handleMouseLeave = () => lerpRate(1.0);

  return (
    <div
      className="relative w-full overflow-hidden"
      style={{ aspectRatio: '16/9', maxHeight: '70vh' }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <LazyVideo
        src={videoSrc}
        className="absolute inset-0 w-full h-full object-cover"
        preload="none"
      />
      {/* Gradient overlay */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(90deg, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.2) 60%, transparent 100%)',
        }}
      />
      {/* Text content */}
      <div className="absolute inset-0 flex flex-col justify-center pl-[5vw]">
        <h3
          className="font-display font-bold uppercase text-starlight"
          style={{
            fontSize: 'clamp(28px, 4vw, 56px)',
            letterSpacing: '0.2em',
            lineHeight: 1.05,
          }}
        >
          {name}
        </h3>
        <p className="font-body text-base text-station-grey mt-3 max-w-[400px] leading-relaxed">
          {description}
        </p>
        <p className="font-mono text-xs uppercase tracking-[0.12em] text-station-grey mt-5">
          TRANSIT: {transit}
        </p>
      </div>
    </div>
  );
}
