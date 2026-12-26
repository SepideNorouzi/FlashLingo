import { Link, Outlet } from "react-router";
import Navbar from "../components/navigation/Navbar";
import LogoMark from "../components/navigation/LogoMark";

function MainLayout() {
  return (
    <div
      className="app-shell flex min-h-dvh"
    >
      {/* Sidebar — lives outside the scroll context so sticky works */}
      <Navbar />

      {/* Main content — this is the only thing that scrolls */}
      <main className="flex-1 overflow-x-hidden">
        <div className="mx-auto w-full max-w-[430px] p-4 pb-24 sm:p-5 md:max-w-7xl md:p-6 md:pb-8 lg:p-8">
          <Link to="/dashboard" className="mb-4 flex w-fit items-center gap-2.5 md:hidden" aria-label="FlashLingo dashboard">
            <LogoMark className="h-9 w-9" />
            <span className="text-base font-semibold tracking-tight text-[var(--text)]">FlashLingo</span>
          </Link>
          <Outlet />
        </div>
      </main>
    </div>
  );
}

export default MainLayout;
