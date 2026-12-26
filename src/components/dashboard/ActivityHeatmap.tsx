import { CalendarDays, Flame } from "lucide-react";

interface ActivityHeatmapProps {
  activityByDate: Record<string, number>;
  currentStreak: number;
  activeDays: number;
}

function dateKey(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function getCalendarDays() {
  const today = new Date();
  today.setHours(12, 0, 0, 0);

  const start = new Date(today);
  start.setDate(start.getDate() - start.getDay() - 11 * 7);

  return Array.from({ length: 84 }, (_, index) => {
    const date = new Date(start);
    date.setDate(start.getDate() + index);
    return { date, key: dateKey(date), isFuture: date > today };
  });
}

const calendarDays = getCalendarDays();
const intensityColors = [
  "var(--activity-0)",
  "var(--activity-1)",
  "var(--activity-2)",
  "var(--activity-3)",
  "var(--activity-4)",
];

function ActivityHeatmap({
  activityByDate,
  currentStreak,
  activeDays,
}: ActivityHeatmapProps) {
  return (
    <article className="premium-panel min-w-0 overflow-hidden p-5 sm:p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--primary)]">
            <CalendarDays size={14} />
            Learning rhythm
          </div>
          <h2 className="mt-2 text-lg font-semibold tracking-tight text-[var(--text)]">
            Your consistency
          </h2>
          <p className="mt-1 text-xs text-[var(--text-light)]">
            Study answers and new cards · last 12 weeks
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-2 rounded-2xl bg-[var(--warning-soft)] px-3 py-2 text-[var(--warning-text)] ring-1 ring-[var(--border-soft)]">
          <Flame size={17} fill="currentColor" />
          <div>
            <p className="text-sm font-bold leading-none">{currentStreak}</p>
            <p className="mt-1 text-[10px] font-medium leading-none">day streak</p>
          </div>
        </div>
      </div>

      <div className="mt-6 overflow-x-auto pb-2">
        <div className="flex min-w-[420px] gap-3">
          <div className="grid h-[124px] grid-rows-7 gap-1 pt-0.5 text-[9px] text-[var(--text-light)]">
            <span />
            <span>Mon</span>
            <span />
            <span>Wed</span>
            <span />
            <span>Fri</span>
            <span />
          </div>
          <div
            className="grid flex-1 grid-flow-col grid-rows-7 gap-1"
            role="grid"
            aria-label="Learning activity over the last 12 weeks"
          >
            {calendarDays.map(({ date, key, isFuture }) => {
              const count = activityByDate[key] ?? 0;
              const intensity = Math.min(4, count);
              const label = `${date.toLocaleDateString(undefined, {
                month: "short",
                day: "numeric",
              })}: ${count} learning ${count === 1 ? "action" : "actions"}`;

              return (
                <span
                  key={key}
                  role="gridcell"
                  aria-label={label}
                  title={label}
                  className="h-3.5 min-w-3.5 rounded-[4px] ring-1 ring-black/[0.03] transition-transform hover:scale-125"
                  style={{
                    background: isFuture
                      ? "var(--activity-0)"
                      : intensityColors[intensity],
                    opacity: isFuture ? 0.35 : 1,
                  }}
                />
              );
            })}
          </div>
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between gap-4 border-t border-[var(--border-soft)] pt-4">
        <p className="text-xs text-[var(--text-light)]">
          <span className="font-semibold text-[var(--text)]">{activeDays}</span> active days
        </p>
        <div className="flex items-center gap-1.5 text-[10px] text-[var(--text-light)]" aria-label="Activity intensity legend">
          <span>Less</span>
          {intensityColors.map((color) => (
            <span key={color} className="h-2.5 w-2.5 rounded-[3px]" style={{ background: color }} />
          ))}
          <span>More</span>
        </div>
      </div>
    </article>
  );
}

export default ActivityHeatmap;
