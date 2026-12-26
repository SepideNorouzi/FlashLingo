interface ProgressBarProps {
  current: number;
  total: number;
}

function ProgressBar({ current, total }: ProgressBarProps) {
  const progress = total > 0 ? Math.min(100, Math.max(0, (current / total) * 100)) : 0;

  return (
    <div
      className="
    mt-2
    h-1.5
    w-full
    max-w-sm
    overflow-hidden
    rounded-full
  "
      style={{
        background: "var(--border)",
      }}
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={total}
      aria-valuenow={Math.min(current, total)}
      aria-label="Study progress"
    >
      <div
        className="
          h-full
          rounded-full
          transition-all
          duration-500
        "
        style={{
          width: `${progress}%`,
          background: "var(--button-gradient)",
        }}
      />
    </div>
  );
}

export default ProgressBar;
