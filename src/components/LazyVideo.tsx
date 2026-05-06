import { useEffect, useRef } from 'react';

interface LazyVideoProps {
  src: string;
  className?: string;
  preload?: 'none' | 'auto' | 'metadata';
  autoPlay?: boolean;
  muted?: boolean;
  loop?: boolean;
  playsInline?: boolean;
  ariaHidden?: boolean;
}

export default function LazyVideo({
  src,
  className = '',
  preload = 'none',
  autoPlay = true,
  muted = true,
  loop = true,
  playsInline = true,
  ariaHidden = true,
}: LazyVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    observerRef.current = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.15 }
    );

    observerRef.current.observe(video);

    return () => {
      observerRef.current?.disconnect();
    };
  }, []);

  return (
    <video
      ref={videoRef}
      src={src}
      className={className}
      preload={preload}
      autoPlay={autoPlay}
      muted={muted}
      loop={loop}
      playsInline={playsInline}
      aria-hidden={ariaHidden}
    />
  );
}
