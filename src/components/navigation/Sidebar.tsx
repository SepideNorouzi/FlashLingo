import { Plus, Search, Settings } from "lucide-react";
import { Link } from "react-router";
import NavButton from "./NavButton";
import type { ModalType } from "../../store/uiStore";
import SidebarModeCard from "./SidebarModeCard";
import LogoMark from "./LogoMark";
import ThemeToggle from "./ThemeToggle";

interface SidebarProps {
  onOpenModal: (modal: ModalType) => void;
}

function Sidebar({ onOpenModal }: SidebarProps) {
  const menuItems = [
    {
      label: "Add flashcard",
      icon: <Plus size={17} />,
      action: () => onOpenModal("add-card"),
    },
    {
      label: "Search library",
      icon: <Search size={17} />,
      action: () => onOpenModal("search"),
    },
    {
      label: "Settings",
      icon: <Settings size={17} />,
      action: () => onOpenModal("settings"),
    },
  ];

  return (
    <aside className="sidebar-surface hidden h-full w-60 flex-col justify-between border-r p-5 backdrop-blur-xl md:flex">
      <div>
        <Link to="/dashboard" className="group flex items-center gap-3 rounded-2xl p-1">
          <LogoMark className="h-10 w-10 transition-transform duration-300 group-hover:-rotate-3 group-hover:scale-105" />
          <div>
            <h1 className="text-[17px] font-semibold tracking-tight text-[var(--text)]">FlashLingo</h1>
            <p className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.14em] text-[var(--text-light)]">Learn beautifully</p>
          </div>
        </Link>

        <p className="mb-2 mt-10 px-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--text-light)]">
          Workspace
        </p>
        <nav className="space-y-1.5">
          {menuItems.map((item) => (
            <NavButton key={item.label} icon={item.icon} label={item.label} onClick={item.action} />
          ))}
        </nav>
      </div>

      <div className="space-y-3">
        <ThemeToggle />
        <SidebarModeCard />
      </div>
    </aside>
  );
}

export default Sidebar;
