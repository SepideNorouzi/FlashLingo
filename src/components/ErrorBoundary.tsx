import { Component, type ErrorInfo, type ReactNode } from "react";

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("FlashLingo encountered an unexpected error", error, info);
  }

  render() {
    if (!this.state.hasError) return this.props.children;

    return (
      <main className="flex min-h-dvh items-center justify-center bg-[var(--bg)] p-6 text-center">
        <div className="w-full max-w-md rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-8 shadow-xl">
          <div className="text-4xl" aria-hidden="true">
            🌸
          </div>
          <h1 className="mt-4 text-2xl font-bold text-[var(--text)]">
            Something went wrong
          </h1>
          <p className="mt-3 text-[var(--text-light)]">
            Your data is safe. Reload the app to continue learning.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-6 rounded-xl bg-[var(--primary)] px-6 py-3 font-semibold text-white transition hover:brightness-110"
          >
            Reload FlashLingo
          </button>
        </div>
      </main>
    );
  }
}

export default ErrorBoundary;
