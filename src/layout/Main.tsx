import { Brain, Layers3, RotateCcw } from "lucide-react";
import StatCard from "../components/dashboard/StatCard";

interface MainProps {
  totalCards: number;
  mistakeCards: number;
  reviewCards: number;
}

function Main({ totalCards, mistakeCards, reviewCards }: MainProps) {
  return (
    <section className="mt-5 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3" aria-label="Learning overview">
      <StatCard
        title="Ready to review"
        value={reviewCards}
        helper="Keep your recall fresh"
        icon={<Brain size={18} />}
        to="/flashcards?mode=all"
        tone="violet"
      />
      <StatCard
        title="Needs attention"
        value={mistakeCards}
        helper="Turn misses into wins"
        icon={<RotateCcw size={18} />}
        to="/flashcards?mode=mistakes"
        tone="rose"
      />
      <StatCard
        title="Collection"
        value={totalCards}
        helper="Words in your library"
        icon={<Layers3 size={18} />}
        to="/flashcards?mode=all"
        tone="indigo"
        className="col-span-2 lg:col-span-1"
      />
    </section>
  );
}

export default Main;
