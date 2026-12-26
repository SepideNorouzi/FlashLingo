import { Outlet } from "react-router";

function StudyLayout() {
  return (
    <main className="min-h-dvh" style={{ background: "var(--bg)" }}>
      <Outlet />
    </main>
  );
}

export default StudyLayout;
