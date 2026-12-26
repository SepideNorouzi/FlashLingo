import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  animate,
  useMotionValue,
  useTransform,
} from "framer-motion";

import type { FlashCard } from "../../types/flashcard";

import CardFront from "./CardFront";
import CardBack from "./CardBack";
import ActionButtons from "./ActionButtons";

import styles from "../../styles/CardViewer.module.css";

interface CardViewerProps {
  card: FlashCard;
  projectName: string;
  onCorrect: () => Promise<boolean>;
  onWrong: () => Promise<boolean>;
  disabled?: boolean;
}

const SWIPE_THRESHOLD = 140;

/**
 * Outer shell: owns nothing but the AnimatePresence boundary.
 * Every time `card.id` changes, the old SwipeCard unmounts (playing its
 * exit animation) and a brand new SwipeCard mounts (fresh state: not
 * flipped, x = 0, no drag history). This is what guarantees every card
 * starts clean — no manual "reset" useEffect needed anymore.
 */
function CardViewer({
  card,
  projectName,
  onCorrect,
  onWrong,
  disabled = false,
}: CardViewerProps) {
  // Tells the exiting card which direction to fly off in.
  const [exitDirection, setExitDirection] = useState<"left" | "right" | null>(
    null,
  );

  return (
    <div className="relative mx-auto h-[430px] w-full max-w-[420px] md:h-[500px] md:max-w-[560px]">
      <AnimatePresence initial={false} custom={exitDirection} mode="popLayout">
        <SwipeCard
          key={card.id}
          card={card}
          projectName={projectName}
          onSwipeRight={async () => {
            setExitDirection("right");
            const success = await onCorrect();
            if (!success) setExitDirection(null);
            return success;
          }}
          onSwipeLeft={async () => {
            setExitDirection("left");
            const success = await onWrong();
            if (!success) setExitDirection(null);
            return success;
          }}
          disabled={disabled}
        />
      </AnimatePresence>
    </div>
  );
}

interface SwipeCardProps {
  card: FlashCard;
  projectName: string;
  onSwipeRight: () => Promise<boolean>;
  onSwipeLeft: () => Promise<boolean>;
  disabled: boolean;
}

function SwipeCard({
  card,
  projectName,
  onSwipeRight,
  onSwipeLeft,
  disabled,
}: SwipeCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);
  const [isResolved, setIsResolved] = useState(false);

  const x = useMotionValue(0);
  const rotate = useTransform(x, [-250, 0, 250], [-14, 0, 14]);
  const rightOpacity = useTransform(x, [0, 150], [0, 1]);
  const leftOpacity = useTransform(x, [-150, 0], [1, 0]);

  const hasDragged = useRef(false);
  // Guards against double-firing onSwipeRight/Left if dragEnd somehow
  // fires more than once before the component unmounts.
  const resolved = useRef(false);

  function handleFlip() {
    if (disabled || resolved.current) return;
    if (hasDragged.current) {
      hasDragged.current = false;
      return;
    }
    setIsFlipped((prev) => !prev);
  }

  function handleDragEnd(
    _: MouseEvent | TouchEvent | PointerEvent,
    info: { offset: { x: number } },
  ) {
    if (!isFlipped || resolved.current || disabled) return;

    const offset = info.offset.x;

    if (offset > SWIPE_THRESHOLD) {
      void resolveAnswer("right");
      return;
    }

    if (offset < -SWIPE_THRESHOLD) {
      void resolveAnswer("left");
      return;
    }

    animate(x, 0, { type: "spring", stiffness: 350, damping: 28 });
  }

  async function resolveAnswer(direction: "left" | "right") {
    if (!isFlipped || resolved.current || disabled) return;
    resolved.current = true;
    setIsResolved(true);
    const success =
      direction === "right" ? await onSwipeRight() : await onSwipeLeft();

    if (!success) {
      resolved.current = false;
      setIsResolved(false);
      animate(x, 0, { type: "spring", stiffness: 350, damping: 28 });
    }
  }

  return (
    <motion.div
      className={`${styles.scene} absolute inset-0`}
      style={{ x, rotate }}
      drag={isFlipped && !disabled ? "x" : false}
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.2}
      onDragStart={() => {
        hasDragged.current = true;
      }}
      onDragEnd={handleDragEnd}
      onClick={handleFlip}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          handleFlip();
        } else if (event.key === "ArrowLeft") {
          void resolveAnswer("left");
        } else if (event.key === "ArrowRight") {
          void resolveAnswer("right");
        }
      }}
      role="button"
      tabIndex={0}
      aria-label={
        isFlipped
          ? "Answer revealed. Use the answer buttons or arrow keys."
          : `Flashcard for ${card.word}. Activate to reveal the answer.`
      }
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      variants={cardVariants}
      exit="exit"
      transition={{ type: "spring", stiffness: 300, damping: 26 }}
    >
      <motion.div
        className={styles.correctOverlay}
        style={{ opacity: rightOpacity }}
      >
        ✅
      </motion.div>
      <motion.div
        className={styles.wrongOverlay}
        style={{ opacity: leftOpacity }}
      >
        ❌
      </motion.div>

      <div className={`${styles.card} ${isFlipped ? styles.flipped : ""}`}>
        <div className={styles.face}>
          <CardFront card={card} projectName={projectName} />
        </div>
        <div className={`${styles.face} ${styles.back}`}>
          <CardBack card={card} />
        </div>
      </div>
      <div
        className="absolute top-[calc(100%+1rem)] w-full"
        onClick={(event) => event.stopPropagation()}
        onKeyDown={(event) => event.stopPropagation()}
      >
        <ActionButtons
          isFlipped={isFlipped}
          disabled={disabled || isResolved}
          onCorrect={() => void resolveAnswer("right")}
          onWrong={() => void resolveAnswer("left")}
        />
      </div>
    </motion.div>
  );
}

const cardVariants = {
  exit: (direction: "left" | "right" | null) => ({
    x: direction === "right" ? 700 : direction === "left" ? -700 : 0,
    rotate: direction === "right" ? 14 : direction === "left" ? -14 : 0,
    opacity: 0,
    transition: { duration: 0.28 },
  }),
};

export default CardViewer;
