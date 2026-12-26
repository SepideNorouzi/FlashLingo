interface LogoMarkProps {
  className?: string;
}

function LogoMark({ className = "h-10 w-10" }: LogoMarkProps) {
  return (
    <span
      className={`relative flex shrink-0 items-center justify-center overflow-hidden rounded-2xl text-2xl shadow-[0_8px_24px_var(--shadow)] ${className}`}
      style={{
        background:
          "linear-gradient(135deg, var(--secondary-light) 0%, var(--primary-light) 100%)",
      }}
      aria-hidden="true"
    >
      🌸
    </span>
  );
}

export default LogoMark;
