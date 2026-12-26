import type { FlashCard } from "../../types/flashcard";
import CardShell from "./CardShell";

interface CardBackProps {
  card: FlashCard;
}

function CardBack({ card }: CardBackProps) {
  return (
    <CardShell background="linear-gradient(180deg,var(--primary-light),var(--secondary-light))">
      <span className="absolute right-8 top-[45%] text-2xl opacity-40">📖</span>
      <span className="absolute left-8 top-[42%] text-xl opacity-35">🌸</span>

      <div className="relative z-10 flex w-full justify-center">
        <div
          className="rounded-full px-5 py-2 text-sm font-semibold"
          style={{
            background: "var(--glass-surface)",
            color: "var(--primary)",
          }}
        >
          Meaning
        </div>
      </div>

      <div className="relative z-10 text-center">
        <h1
          className="max-w-full break-words text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl"
          style={{ color: "var(--text)" }}
        >
          {card.word}
        </h1>
        {card.pronunciation && (
          <p
            className="mt-4 text-lg italic md:text-xl"
            style={{ color: "var(--text-light)" }}
          >
            /{card.pronunciation}/
          </p>
        )}
        <div
          className="mx-auto mt-8 max-w-xs rounded-3xl px-6 py-5"
          style={{
            background: "var(--glass-surface)",
            backdropFilter: "blur(14px)",
            WebkitBackdropFilter: "blur(14px)",
          }}
        >
          <p
            className="mb-2 text-xs uppercase tracking-[0.25em]"
            style={{ color: "var(--text-light)" }}
          >
            Translation
          </p>
          <h2
            className="break-words text-2xl font-bold sm:text-3xl md:text-4xl"
            style={{ color: "var(--text)" }}
          >
            {card.meaning}
          </h2>
        </div>
        <p className="mt-5 text-center text-xs font-medium text-[var(--text-light)] opacity-75 sm:text-sm">
          Choose below or use the arrow keys
        </p>
      </div>
    </CardShell>
  );
}

export default CardBack;
