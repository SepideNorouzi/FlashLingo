import { Cloud, HardDrive } from "lucide-react";
import { useModeStore } from "../../store/modeStore";

function SidebarModeCard() {
  const mode = useModeStore((state) => state.mode);
  const isDemo = mode === "demo";

  return (
    <div className="rounded-2xl border border-[var(--border-soft)] bg-[var(--surface-soft)] p-3.5 shadow-[0_8px_24px_var(--panel-shadow)]">
      <div className="flex items-center gap-2.5">
        <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[var(--surface)] text-[var(--primary)] shadow-sm">
          {isDemo ? <HardDrive size={15} /> : <Cloud size={15} />}
        </span>
        <div className="min-w-0">
          <p className="text-xs font-semibold text-[var(--text)]">{isDemo ? "Demo workspace" : "Cloud workspace"}</p>
          <p className="mt-0.5 truncate text-[10px] text-[var(--text-light)]">{isDemo ? "Saved in this browser" : "Synced to your account"}</p>
        </div>
      </div>
    </div>
  );
}

export default SidebarModeCard;
