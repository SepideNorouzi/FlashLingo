import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router";

interface StatCardProps {
  title: string;
  value: number;
  helper: string;
  icon: ReactNode;
  to: string;
  tone: "violet" | "rose" | "indigo";
  className?: string;
}

const tones = {
  violet: {
    icon: "bg-[var(--primary-light)] text-[var(--primary)]",
    glow: "bg-violet-400/20",
    value: "text-[var(--text)]",
  },
  rose: {
    icon: "bg-[var(--secondary-light)] text-[var(--secondary)]",
    glow: "bg-rose-400/20",
    value: "text-[var(--text)]",
  },
  indigo: {
    icon: "bg-[var(--primary-light)] text-[var(--accent)]",
    glow: "bg-indigo-400/20",
    value: "text-[var(--text)]",
  },
};

function StatCard({
  title,
  value,
  helper,
  icon,
  to,
  tone,
  className = "",
}: StatCardProps) {
  const colors = tones[tone];

  return (
    <Link
      to={to}
      className={`premium-panel group relative isolate min-h-32 overflow-hidden p-4 sm:p-5 ${className}`}
      aria-label={`${title}: ${value} cards`}
    >
      <div className={`absolute -right-10 -top-10 -z-10 h-28 w-28 rounded-full blur-2xl ${colors.glow}`} />
      <div className="flex items-start justify-between gap-3">
        <span className={`flex h-9 w-9 items-center justify-center rounded-xl ${colors.icon}`}>
          {icon}
        </span>
        <ArrowUpRight size={15} className="text-[var(--text-light)] opacity-50 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" />
      </div>
      <div className="mt-4 flex items-end justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-[var(--text-light)]">{title}</p>
          <p className={`mt-0.5 text-2xl font-semibold tracking-tight ${colors.value}`}>{value}</p>
        </div>
        <p className="max-w-20 text-right text-[10px] leading-4 text-[var(--text-light)]">{helper}</p>
      </div>
    </Link>
  );
}

export default StatCard;
