import { Moon, Sun } from "lucide-react";
import { useThemeStore, type AppTheme } from "../../store/themeStore";

const options: Array<{ value: AppTheme; label: string; icon: typeof Sun }> = [
  { value: "light", label: "Light", icon: Sun },
  { value: "dark", label: "Dark", icon: Moon },
];

function ThemeToggle() {
  const theme = useThemeStore((state) => state.theme);
  const setTheme = useThemeStore((state) => state.setTheme);

  return (
    <div>
      <p className="mb-2 px-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--text-light)]">
        Appearance
      </p>
      <div className="grid grid-cols-2 gap-1 rounded-2xl border border-[var(--border-soft)] bg-[var(--surface-soft)] p-1" role="group" aria-label="Color theme">
        {options.map(({ value, label, icon: Icon }) => {
          const active = theme === value;
          return (
            <button
              key={value}
              type="button"
              onClick={() => setTheme(value)}
              aria-pressed={active}
              className={`flex items-center justify-center gap-1.5 rounded-xl px-2 py-2 text-[11px] font-medium transition-all ${
                active
                  ? "bg-[var(--surface)] text-[var(--primary)] shadow-sm ring-1 ring-[var(--border)]"
                  : "text-[var(--text-light)] hover:text-[var(--text)]"
              }`}
            >
              <Icon size={14} fill={active ? "currentColor" : "none"} />
              {label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default ThemeToggle;
