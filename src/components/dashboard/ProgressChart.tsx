import { ChartNoAxesCombined, Sparkles } from "lucide-react";
import type { DailyProgress } from "../../hooks/useLearningAnalytics";

interface ProgressChartProps {
  progress: DailyProgress[];
  accuracy: number;
  attempts: number;
}

const WIDTH = 360;
const HEIGHT = 170;
const LEFT = 30;
const RIGHT = 12;
const TOP = 18;
const BOTTOM = 36;

function ProgressChart({ progress, accuracy, attempts }: ProgressChartProps) {
  const chartWidth = WIDTH - LEFT - RIGHT;
  const chartHeight = HEIGHT - TOP - BOTTOM;
  const points = progress.map((day, index) => {
    const x =
      LEFT +
      (progress.length === 1
        ? chartWidth / 2
        : (index / (progress.length - 1)) * chartWidth);
    const y = TOP + ((100 - day.accuracy) / 100) * chartHeight;
    return { ...day, x, y };
  });
  const linePath = points
    .map((point, index) => `${index ? "L" : "M"} ${point.x} ${point.y}`)
    .join(" ");
  const areaPath = points.length
    ? `${linePath} L ${points[points.length - 1].x} ${TOP + chartHeight} L ${points[0].x} ${TOP + chartHeight} Z`
    : "";

  return (
    <article className="premium-panel min-w-0 overflow-hidden p-5 sm:p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--secondary)]">
            <ChartNoAxesCombined size={14} />
            Recent progress
          </div>
          <h2 className="mt-2 text-lg font-semibold tracking-tight text-[var(--text)]">
            Recall accuracy
          </h2>
          <p className="mt-1 text-xs text-[var(--text-light)]">
            Your last seven active study days
          </p>
        </div>

        <div className="rounded-2xl bg-[var(--secondary-light)] px-3 py-2 text-right ring-1 ring-[var(--border-soft)]">
          <p className="text-lg font-bold leading-none text-[var(--secondary)]">{accuracy}%</p>
          <p className="mt-1 text-[10px] font-medium text-[var(--secondary)]">{attempts} attempts</p>
        </div>
      </div>

      {points.length ? (
        <div className="mt-4">
          <svg
            viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
            className="w-full"
            role="img"
            aria-label={`Recent recall accuracy is ${accuracy} percent`}
          >
            <defs>
              <linearGradient id="progress-line" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#7c3aed" />
                <stop offset="100%" stopColor="#db2777" />
              </linearGradient>
              <linearGradient id="progress-area" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#a78bfa" stopOpacity="0.34" />
                <stop offset="100%" stopColor="#a78bfa" stopOpacity="0" />
              </linearGradient>
            </defs>

            {[100, 50, 0].map((value) => {
              const y = TOP + ((100 - value) / 100) * chartHeight;
              return (
                <g key={value}>
                  <line
                    x1={LEFT}
                    x2={WIDTH - RIGHT}
                    y1={y}
                    y2={y}
                    stroke="var(--border)"
                    strokeDasharray="4 5"
                  />
                  <text x="0" y={y + 3} fontSize="9" fill="var(--text-light)">
                    {value}%
                  </text>
                </g>
              );
            })}

            <path d={areaPath} fill="url(#progress-area)" />
            <path
              d={linePath}
              fill="none"
              stroke="url(#progress-line)"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {points.map((point) => (
              <g key={point.date}>
                <circle
                  cx={point.x}
                  cy={point.y}
                  r="5"
                  fill="var(--chart-point)"
                  stroke="#8b5cf6"
                  strokeWidth="3"
                >
                  <title>
                    {point.accuracy}% accuracy across {point.attempts} attempts
                  </title>
                </circle>
                <text
                  x={point.x}
                  y={HEIGHT - 10}
                  textAnchor="middle"
                  fontSize="9"
                  fill="var(--text-light)"
                >
                  {new Date(`${point.date}T12:00:00`).toLocaleDateString(
                    undefined,
                    { month: "short", day: "numeric" },
                  )}
                </text>
              </g>
            ))}
          </svg>
        </div>
      ) : (
        <div className="mt-6 flex h-36 flex-col items-center justify-center rounded-2xl bg-[var(--surface-soft)] text-center">
          <Sparkles size={22} className="text-[var(--primary)]" />
          <p className="mt-2 text-sm font-medium text-[var(--text)]">
            Your progress starts here
          </p>
          <p className="mt-1 text-xs text-[var(--text-light)]">
            Complete a study session to reveal your trend.
          </p>
        </div>
      )}
    </article>
  );
}

export default ProgressChart;
