import { useState } from "react";
import { Plus } from "lucide-react";

interface AddProjectCardProps {
  onAdd: (name: string) => Promise<void>;
  isAdding?: boolean;
  disabled?: boolean;
}

function AddProjectCard({
  onAdd,
  isAdding = false,
  disabled = false,
}: AddProjectCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState("");

  if (!isEditing) {
    return (
      <button
        onClick={() => setIsEditing(true)}
        type="button"
        disabled={disabled}
        className="group flex min-h-[106px] w-full items-center justify-center gap-2 rounded-2xl border border-dashed border-[var(--border)] bg-[var(--primary-light)] text-sm font-medium text-[var(--primary)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--primary)] hover:brightness-105 hover:shadow-md active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50"
        style={{
          borderColor: "var(--border)",
          background: "var(--surface-soft)",
          color: "var(--text-light)",
        }}
      >
        <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-[var(--surface)] shadow-sm transition group-hover:scale-105">
          <Plus size={14} />
        </span>
        Add project
      </button>
    );
  }

  return (
    <div
      className="rounded-2xl border p-4"
      style={{
        background: "var(--surface)",
        borderColor: "var(--border)",
        boxShadow: "0 10px 25px var(--shadow)",
      }}
    >
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Project name..."
        aria-label="Project name"
        maxLength={60}
        autoFocus
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            setIsEditing(false);
            setName("");
          }
        }}
        className="
  w-full
  rounded-xl
  border
  px-4
  py-3
  outline-none
  transition
  focus:ring-2
"
        style={{
          borderColor: "var(--border)",
          boxShadow: "0 0 0 2px transparent",
        }}
      />

      <div className="mt-4 flex justify-end gap-3">
        <button
          type="button"
          onClick={() => {
            setIsEditing(false);
            setName("");
          }}
          className="
      rounded-xl
      px-4
      py-2
      font-medium
      transition-colors
      hover:bg-[var(--surface-soft)]
    "
          style={{ color: "var(--text-light)" }}
        >
          Cancel
        </button>

        <button
          onClick={async () => {
            if (!name.trim()) return;

            try {
              await onAdd(name.trim());
              setName("");
              setIsEditing(false);
            } catch {
              // The parent displays the actionable error toast.
            }
          }}
          type="button"
          disabled={!name.trim() || isAdding}
          className={`
      rounded-xl
      px-5
      py-2
      font-medium
      text-white
      transition-all
      ${
        !name.trim() || isAdding
          ? "cursor-not-allowed opacity-50"
          : "hover:-translate-y-0.5 hover:brightness-105 active:scale-95"
      }
    `}
          style={{
            background: "var(--button-gradient)",
          }}
        >
          {isAdding ? "Adding..." : "Add"}
        </button>
      </div>
    </div>
  );
}

export default AddProjectCard;
