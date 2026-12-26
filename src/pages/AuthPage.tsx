import { useForm } from "react-hook-form";
import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema, signupSchema } from "../schemas/authSchema";
import { useAuth } from "../hooks/useAuth";
import { hasSupabase } from "../lib/supabase";
import { useNavigate } from "react-router";
import { useModeStore } from "../store/modeStore";

import styles from "../styles/AuthLayout.module.css";

type AuthForm = {
  username?: string;
  email: string;
  password: string;
};

function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const [authError, setAuthError] = useState("");
  const [authInfo, setAuthInfo] = useState("");
  const { login, signup, loading } = useAuth();
  const navigate = useNavigate();
  const setMode = useModeStore((state) => state.setMode);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<AuthForm>({
    resolver: zodResolver(isLogin ? loginSchema : signupSchema),
  });

  async function onSubmit(data: AuthForm) {
    setAuthError("");
    setAuthInfo("");
    try {
      if (isLogin) {
        await login(data.email, data.password);
      } else {
        const result = await signup(data.username!, data.email, data.password);
        if (result.requiresEmailConfirmation) {
          setAuthInfo(
            "Account created. Check your email to confirm it, then sign in.",
          );
          setIsLogin(true);
        }
      }
      reset();
    } catch (error: unknown) {
      const message =
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again.";
      setAuthError(message);
    }
  }

  return (
    <main
      className={`${styles.page} flex min-h-dvh items-center justify-center px-4 py-8 sm:px-6 sm:py-10`}
      style={{
        background: "var(--bg)",
      }}
    >
      <span className={`${styles.sparkle} ${styles.sparkle1}`}>🌸</span>

      <span className={`${styles.sparkle} ${styles.sparkle2}`}>✨</span>

      <span className={`${styles.sparkle} ${styles.sparkle3}`}>💮</span>

      <span className={`${styles.sparkle} ${styles.sparkle4}`}>🌷</span>

      <span className={`${styles.sparkle} ${styles.sparkle5}`}>✨</span>

      <span className={`${styles.sparkle} ${styles.sparkle6}`}>🌸</span>
      <div
        className="relative z-10 w-full max-w-xl rounded-3xl border p-6 sm:p-10"
        style={{
          background: "var(--surface-gradient)",
          borderColor: "var(--border)",
          boxShadow: "0 20px 40px var(--shadow)",
        }}
      >
        <div className="text-center">
          <h2
            className={`${styles.title}
    mt-8
    text-2xl
    sm:text-3xl
    font-semibold`}
            style={{
              color: "var(--text)",
            }}
          >
            {isLogin ? "Welcome back!" : "Create your account"}
          </h2>

          <p
            className={`${styles.subtitle}
    mt-5
    text-base
    sm:text-lg
    leading-7
    max-w-sm
    mx-auto`}
            style={{
              color: "var(--text-light)",
            }}
          >
            {isLogin
              ? "Sign in to continue your learning journey."
              : "Create an account to save your flashcards and study progress."}
          </p>
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="mt-10 space-y-5"
          noValidate
        >
          {!hasSupabase && (
            <div
              role="status"
              className="rounded-2xl border border-[var(--border)] bg-[var(--surface-soft)] p-4 text-sm text-[var(--text-light)]"
            >
              <p>Account sign-in is not configured for this deployment.</p>
              <button
                type="button"
                className="mt-3 font-semibold text-[var(--primary)] underline-offset-4 hover:underline"
                onClick={() => {
                  setMode("demo");
                  navigate("/dashboard");
                }}
              >
                Continue in demo mode
              </button>
            </div>
          )}
          <div
            className={`
    overflow-hidden
    transition-all
    duration-300
    ${isLogin ? "max-h-0 opacity-0" : "max-h-40 opacity-100"}
  `}
          >
            {!isLogin && (
              <div className="pb-5">
                <label
                  htmlFor="username"
                  className="mb-2 block text-sm font-medium"
                  style={{
                    color: "var(--text)",
                  }}
                >
                  Username
                </label>

                <input
                  id="username"
                  {...register("username")}
                  type="text"
                  autoComplete="username"
                  placeholder="Sepide"
                  className="
w-full
rounded-xl
px-4
py-3
outline-none
transition-all
duration-200
focus:scale-[1.01]
focus:ring-2
"
                  style={{
                    background: "var(--surface)",
                    border: "1px solid var(--border)",
                    borderColor: "var(--border)",
                    boxShadow: "0 0 0 transparent",
                  }}
                />
                {errors.username && (
                  <p className="mt-2 text-sm text-red-500">
                    {errors.username.message}
                  </p>
                )}
              </div>
            )}
          </div>
          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-sm font-medium"
              style={{
                color: "var(--text)",
              }}
            >
              Email
            </label>

            <input
              id="email"
              {...register("email")}
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              className="
w-full
rounded-xl
px-4
py-3
outline-none
transition-all
duration-200
focus:scale-[1.01]
focus:ring-2
"
              style={{
                background: "var(--surface)",
                border: "1px solid var(--border)",
                borderColor: "var(--border)",
                boxShadow: "0 0 0 transparent",
              }}
            />
            {errors.email && (
              <p className="mt-2 text-sm text-red-500">
                {errors.email.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="password"
              className="mb-2 block text-sm font-medium"
              style={{
                color: "var(--text)",
              }}
            >
              Password
            </label>

            <input
              id="password"
              {...register("password")}
              type="password"
              autoComplete={isLogin ? "current-password" : "new-password"}
              placeholder="••••••••"
              className="
w-full
rounded-xl
px-4
py-3
outline-none
transition-all
duration-200
focus:scale-[1.01]
focus:ring-2
"
              style={{
                background: "var(--surface)",
                border: "1px solid var(--border)",
                borderColor: "var(--border)",
                boxShadow: "0 0 0 transparent",
              }}
            />
            {errors.password && (
              <p className="mt-2 text-sm text-red-500">
                {errors.password.message}
              </p>
            )}
            {authError && (
              <p role="alert" className="mt-2 text-sm text-red-600">
                {authError}
              </p>
            )}
            {authInfo && (
              <p role="status" className="mt-2 text-sm text-emerald-700">
                {authInfo}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={loading || !hasSupabase}
            className="
              mt-6
              w-full
              rounded-2xl
              py-4
              text-lg
              font-semibold
              transition-all
              duration-200
              hover:scale-[1.02]
              active:scale-[0.98]
              disabled:cursor-not-allowed
              disabled:opacity-60
            "
            style={{
              background: "var(--button-gradient)",
              color: "white",
            }}
          >
            {loading
              ? isLogin
                ? "Signing in..."
                : "Creating account..."
              : isLogin
                ? "Sign In"
                : "Create Account"}
          </button>
        </form>

        <div
          className="mt-10 text-center"
          style={{
            color: "var(--text-light)",
          }}
        >
          <span>
            {isLogin ? "Don't have an account?" : "Already have an account?"}
          </span>

          <button
            type="button"
            disabled={loading}
            onClick={() => {
              setIsLogin((prev) => !prev);
              reset();
              setAuthError("");
              setAuthInfo("");
            }}
            className="ml-2 font-semibold transition"
            style={{
              color: "var(--primary)",
            }}
          >
            {isLogin ? "Create one" : "Sign In"}
          </button>
        </div>

        <div
          className="mt-12 border-t pt-6 text-center"
          style={{
            borderColor: "var(--border)",
          }}
        >
          <p
            className="text-xs"
            style={{
              color: "var(--text-light)",
            }}
          >
            FlashLingo v1.0.0
          </p>
        </div>
      </div>
    </main>
  );
}

export default Auth;
