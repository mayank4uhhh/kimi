interface TelemetryReadoutProps {
  label: string;
  value: string;
  variant?: 'default' | 'life-support' | 'fuel';
}

export default function TelemetryReadout({ label, value, variant = 'default' }: TelemetryReadoutProps) {
  const barColor = variant === 'life-support' ? '#4CAF50' : '#FF0000';

  return (
    <div>
      <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-station-grey">
        {label}
      </p>
      <p className="font-mono text-base text-starlight mt-1">
        {value}
      </p>
      <div className="relative mt-2 h-[2px] overflow-hidden" style={{ background: 'rgba(176, 190, 197, 0.15)' }}>
        {variant === 'fuel' ? (
          <div className="h-full fuel-deplete" style={{ background: barColor }} />
        ) : (
          <div
            className={`h-full w-[20%] ${variant === 'life-support' ? 'scan-pulse' : 'scan-bar-animated'}`}
            style={{ background: barColor }}
          />
        )}
      </div>
    </div>
  );
}
