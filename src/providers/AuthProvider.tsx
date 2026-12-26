import { useEffect } from "react";
import { hasSupabase, supabase } from "../lib/supabase";
import { useAuthStore } from "../store/authStore";
import { useModeStore } from "../store/modeStore";

export default function AuthProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  useEffect(() => {
    const authStore = useAuthStore.getState();
    const modeStore = useModeStore.getState();

    if (!hasSupabase) {
      authStore.clear();
      modeStore.setMode("demo");
      authStore.setInitialized(true);
      return;
    }

    let active = true;

    async function initialize() {
      try {
        const {
          data: { session },
          error,
        } = await supabase!.auth.getSession();

        if (!active) return;
        if (error) throw error;

        if (session) {
          authStore.setUser(session.user);
          authStore.setSession(session);
          modeStore.setMode("admin");
        } else {
          authStore.clear();
          modeStore.setMode("demo");
        }
      } catch (error) {
        if (!active) return;
        console.error("Unable to restore the authentication session", error);
        authStore.clear();
        modeStore.setMode("demo");
      } finally {
        if (active) authStore.setInitialized(true);
      }
    }

    void initialize();

    const {
      data: { subscription },
    } = supabase!.auth.onAuthStateChange((_event, session) => {
      if (!active) return;
      if (session) {
        authStore.setUser(session.user);
        authStore.setSession(session);
        modeStore.setMode("admin");
      } else {
        authStore.clear();
        modeStore.setMode("demo");
      }
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  return children;
}
