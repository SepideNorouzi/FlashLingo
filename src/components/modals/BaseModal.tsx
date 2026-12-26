import { useEffect, useId, useRef, type ReactNode } from "react";
import { createPortal } from "react-dom";
import type { ModalProps } from "../../types/modal";

interface BaseModalProps extends ModalProps {
  title: string;
  children: ReactNode;
}

function BaseModal({ open, onClose, title, children }: BaseModalProps) {
  const titleId = useId();
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panelRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
        return;
      }

      if (event.key !== "Tab" || !panelRef.current) return;

      const focusable = panelRef.current.querySelectorAll<HTMLElement>(
        'button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [href], [tabindex]:not([tabindex="-1"])',
      );
      if (!focusable.length) {
        event.preventDefault();
        panelRef.current.focus();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
    };
  }, [open, onClose]);

  if (!open) return null;

  return createPortal(
    <div
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      className="
        fixed inset-0 z-50
        flex items-center justify-center
        bg-black/40
        backdrop-blur-sm
        p-4
        overflow-y-auto
      "
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className="
          w-full
          max-w-lg
          rounded-3xl
          bg-[var(--surface)]
          p-6
          shadow-xl
          outline-none
        "
      >
        {/* Header */}

        <div className="mb-6 flex items-center justify-between">
          <h2 id={titleId} className="text-2xl font-bold text-[var(--text)]">
            {title}
          </h2>

          <button
            onClick={onClose}
            type="button"
            aria-label={`Close ${title}`}
            className="
              rounded-full
              p-2
              transition
              hover:bg-[var(--surface-soft)]
            "
          >
            ✕
          </button>
        </div>

        {/* Content */}

        {children}
      </div>
    </div>,
    document.body,
  );
}

export default BaseModal;
