import type { ReactNode } from "react";

interface NavButtonProps {
  icon: ReactNode;
  label: string;
  onClick: () => void;
}

function NavButton({ icon, label, onClick }: NavButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-[13px] font-medium text-[var(--text-light)] transition-all duration-200 hover:bg-[var(--surface)] hover:text-[var(--primary)] hover:shadow-[0_6px_18px_var(--panel-shadow)] active:scale-[0.98]"
    >
      <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[var(--primary-light)] text-[var(--primary)] transition-colors">
        {icon}
      </span>
      <span>{label}</span>
    </button>
  );
}

export default NavButton;
