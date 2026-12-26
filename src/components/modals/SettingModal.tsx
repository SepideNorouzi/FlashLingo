import BaseModal from "./BaseModal";
import type { ModalProps } from "../../types/modal";
import { useAuth } from "../../hooks/useAuth";
import { useNavigate } from "react-router";
import { toast } from "sonner";
import { useModeStore } from "../../store/modeStore";
import { useCardStore } from "../../store/demoCardStore";
import { useProjectStore } from "../../store/demoProjectStore";
import { useAnalyticsStore } from "../../store/analyticsStore";
import ThemeToggle from "../navigation/ThemeToggle";

function SettingModal(props: ModalProps) {
  const { logout, loading, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const setMode = useModeStore((state) => state.setMode);

  async function handleLogout() {
    try {
      await logout();
      props.onClose();
    } catch (error) {
      console.error(error);
      toast.error("We couldn't sign you out. Please try again.");
    }
  }

  function resetDemo() {
    if (!window.confirm("Reset all demo projects and flashcards to the samples?")) {
      return;
    }
    useProjectStore.getState().resetProjects();
    useCardStore.getState().resetCards();
    useAnalyticsStore.getState().resetAnalytics();
    toast.success("Demo data reset.");
    props.onClose();
  }

  return (
    <BaseModal {...props} title="Settings">
      <div className="space-y-6">
        <ThemeToggle />
        {isAuthenticated ? (
          <button
            onClick={handleLogout}
            disabled={loading}
            className="
              w-full
              rounded-xl
              py-3
              font-semibold
              transition
              hover:opacity-90
              disabled:opacity-50
            "
            style={{
              background: "#dc2626",
              color: "white",
            }}
          >
            {loading ? "Signing out..." : "Sign Out"}
          </button>
        ) : (
          <div className="space-y-4">
            <p
              className="text-center text-sm"
              style={{ color: "var(--text-light)" }}
            >
              You are currently in Demo Mode. Changes are saved in this
              browser.
            </p>
            <button
              type="button"
              onClick={() => {
                setMode("admin");
                props.onClose();
                navigate("/auth");
              }}
              className="w-full rounded-xl bg-[var(--primary)] py-3 font-semibold text-white transition hover:brightness-110"
            >
              Sign in to an account
            </button>
            <button
              type="button"
              onClick={resetDemo}
              className="w-full rounded-xl border border-[var(--border)] py-3 font-semibold text-[var(--text)] transition hover:bg-[var(--surface-soft)]"
            >
              Reset demo data
            </button>
          </div>
        )}
      </div>
    </BaseModal>
  );
}

export default SettingModal;
