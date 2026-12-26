import type { ReactNode } from "react";

interface BottomNavButtonProps {
  icon: ReactNode;
  onClick: () => void;
  label: string;
}

function BottomNavButton({
  icon,
  onClick,
  label,
}: BottomNavButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={`
        flex
        h-11
        w-11
        items-center
        justify-center
        rounded-2xl
        transition-all
        duration-300
        active:scale-95
      `}
      style={{
        background: "var(--surface)",
        color: "var(--primary)",
      }}
    >
      <span className="text-2xl">{icon}</span>
    </button>
  );
}

export default BottomNavButton;
