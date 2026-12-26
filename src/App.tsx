import Router from "./app/Router";
import Loading from "./components/Loading";
import ErrorBoundary from "./components/ErrorBoundary";
import { useAuthStore } from "./store/authStore";

function App() {
  const initialized = useAuthStore((state) => state.initialized);

  if (!initialized) {
    return <Loading />;
  }

  return (
    <ErrorBoundary>
      <Router />
    </ErrorBoundary>
  );
}

export default App;
