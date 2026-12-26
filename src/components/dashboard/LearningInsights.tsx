import type { LearningAnalytics } from "../../hooks/useLearningAnalytics";
import ActivityHeatmap from "./ActivityHeatmap";
import ProgressChart from "./ProgressChart";

interface LearningInsightsProps {
  analytics: LearningAnalytics;
}

function LearningInsights({ analytics }: LearningInsightsProps) {
  return (
    <section className="mt-5 grid gap-5 xl:grid-cols-[1.08fr_.92fr]" aria-label="Learning insights">
      <ActivityHeatmap
        activityByDate={analytics.activityByDate}
        currentStreak={analytics.currentStreak}
        activeDays={analytics.activeDays}
      />
      <ProgressChart
        progress={analytics.progress}
        accuracy={analytics.recentAccuracy}
        attempts={analytics.recentAttempts}
      />
    </section>
  );
}

export default LearningInsights;
