import { ArrowUpRight, BookOpen, Flame, Sparkles } from "lucide-react";
import { Link } from "react-router";
import img from "../assets/images/header.svg";

interface HeaderProps {
  username: string;
  reviewCards: number;
  totalCards: number;
  currentStreak: number;
}

function Header({
  username,
  reviewCards,
  totalCards,
  currentStreak,
}: HeaderProps) {
  const today = new Date().toLocaleDateString(undefined, {
    weekday: "long",
    month: "short",
    day: "numeric",
  });

  return (
    <header className="relative isolate min-h-[280px] overflow-hidden rounded-[32px] bg-[linear-gradient(125deg,#312065_0%,#6d28d9_48%,#c0267e_100%)] px-6 py-7 text-white shadow-[0_24px_70px_rgba(76,29,149,.28)] sm:px-8 sm:py-8 lg:min-h-[300px] lg:px-10">
      <div className="absolute -left-20 -top-32 -z-10 h-80 w-80 rounded-full bg-violet-300/25 blur-3xl" />
      <div className="absolute -bottom-40 right-10 -z-10 h-80 w-80 rounded-full bg-pink-300/25 blur-3xl" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_78%_15%,rgba(255,255,255,.2),transparent_23%)]" />

      <div className="relative z-10 flex min-h-[224px] items-center justify-between gap-6">
        <div className="max-w-xl">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[11px] font-medium text-white/85 backdrop-blur-md">
              <Sparkles size={12} />
              {today}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-orange-200/20 bg-orange-300/15 px-3 py-1.5 text-[11px] font-semibold text-orange-50 backdrop-blur-md">
              <Flame size={12} fill="currentColor" />
              {currentStreak} day streak
            </span>
          </div>

          <p className="mt-6 text-sm font-medium text-violet-100">Welcome back, {username}</p>
          <h1 className="mt-1 max-w-lg text-3xl font-semibold leading-[1.08] tracking-[-0.03em] sm:text-4xl lg:text-[42px]">
            Small lessons.
            <span className="block text-pink-200">Remarkable progress.</span>
          </h1>
          <p className="mt-4 max-w-md text-sm leading-6 text-violet-100/85">
            Keep your momentum alive with a focused review session today.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link
              to="/flashcards?mode=all"
              className="group inline-flex items-center gap-2 rounded-2xl bg-white px-4 py-2.5 text-sm font-semibold text-violet-800 shadow-[0_10px_30px_rgba(30,17,64,.2)] transition hover:-translate-y-0.5 hover:shadow-[0_14px_35px_rgba(30,17,64,.3)]"
            >
              Start a review
              <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <div className="flex items-center gap-2 text-xs text-white/80">
              <BookOpen size={15} />
              {reviewCards} due · {totalCards} total cards
            </div>
          </div>
        </div>

        <div className="relative hidden h-56 w-56 shrink-0 items-center justify-center lg:flex lg:h-64 lg:w-64">
          <div className="absolute inset-4 rounded-full border border-white/10 bg-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,.2)] backdrop-blur-md" />
          <div className="absolute inset-10 rounded-full border border-white/10" />
          <img
            src={img}
            alt=""
            aria-hidden="true"
            className="relative z-10 h-[118%] w-[118%] object-contain drop-shadow-[0_22px_25px_rgba(30,17,64,.25)]"
          />
          <span className="absolute right-1 top-8 rounded-2xl border border-white/15 bg-white/15 px-3 py-2 text-xs font-medium shadow-lg backdrop-blur-md">
            +{Math.max(1, reviewCards)} to master
          </span>
        </div>
      </div>
    </header>
  );
}

export default Header;
