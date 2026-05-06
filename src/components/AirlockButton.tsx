interface AirlockButtonProps {
  onClick?: () => void;
  className?: string;
}

export default function AirlockButton({ onClick, className = '' }: AirlockButtonProps) {
  return (
    <button
      className={`airlock-circle ${className}`}
      onClick={onClick}
      aria-label="Scroll to destinations"
    >
      <span className="airlock-fill" />
      <svg
        className="airlock-chevron"
        width="16"
        height="16"
        viewBox="0 0 16 16"
        fill="none"
      >
        <path
          d="M6 4L10 8L6 12"
          stroke="#F5F5F5"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}
