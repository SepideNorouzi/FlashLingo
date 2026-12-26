import { lazy, Suspense } from "react";
import { Navigate, Outlet, Route, Routes } from "react-router";
import ProtectedRoutes from "../components/auth/ProtectedRoutes";
import { useModeStore } from "../store/modeStore";
import Loading from "../components/Loading";
import RedirectIfAuthenticated from "../components/auth/RedirectAuth";

const Dashboard = lazy(() => import("../pages/Dashboard"));
const MainLayout = lazy(() => import("../layout/MainLayout"));
const Flashcard = lazy(() => import("../pages/FlashCard"));
const StudyLayout = lazy(() => import("../layout/StudyLayout"));
const Intro = lazy(() => import("../pages/Intro"));
const AuthPage = lazy(() => import("../pages/AuthPage"));

function ModeGuard() {
  const mode = useModeStore((state) => state.mode);
  return mode === "admin" ? <ProtectedRoutes /> : <Outlet />;
}

function Router() {
  return (
    <Suspense fallback={<Loading />}>
      <Routes>
        <Route
          path="/"
          element={
            <RedirectIfAuthenticated>
              <Intro />
            </RedirectIfAuthenticated>
          }
        />
        <Route
          path="/auth"
          element={
            <RedirectIfAuthenticated>
              <AuthPage />
            </RedirectIfAuthenticated>
          }
        />
        <Route element={<ModeGuard />}>
          <Route element={<MainLayout />}>
            <Route path="/dashboard" element={<Dashboard />} />
          </Route>

          <Route element={<StudyLayout />}>
            <Route path="/flashcards" element={<Flashcard />} />
          </Route>
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  );
}

export default Router;
