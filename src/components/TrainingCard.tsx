import LazyVideo from './LazyVideo';

interface TrainingCardProps {
  videoSrc: string;
  phase: string;
  title: string;
  description: string;
}

export default function TrainingCard({ videoSrc, phase, title, description }: TrainingCardProps) {
  return (
    <div className="group cursor-default" style={{ transition: 'transform 0.3s ease' }}
      onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.transform = 'translateY(-4px)'; }}
      onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.transform = 'translateY(0)'; }}
    >
      <div className="overflow-hidden" style={{ aspectRatio: '4/3' }}>
        <LazyVideo
          src={videoSrc}
          className="w-full h-full object-cover"
          preload="none"
        />
      </div>
      <div className="p-8 bg-vacuum">
        <p className="font-mono text-xs uppercase tracking-[0.12em] text-hal-red group-hover:text-starlight transition-colors duration-300">
          {phase}
        </p>
        <h3 className="font-display font-bold text-2xl uppercase tracking-[0.15em] text-starlight mt-3">
          {title}
        </h3>
        <p className="font-body text-[15px] text-station-grey leading-relaxed mt-3">
          {description}
        </p>
      </div>
    </div>
  );
}
