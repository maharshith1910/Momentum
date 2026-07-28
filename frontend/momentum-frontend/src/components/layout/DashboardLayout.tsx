import type { ReactNode } from "react";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import { DashboardProvider } from "../../context/DashboardContext";
import { ThemeProvider } from "../../context/ThemeContext";
import { useDashboard } from "../../context/DashboardContext";

type DashboardLayoutProps = {
  children: ReactNode;
};

// Inner layout — has access to DashboardContext
function DashboardLayoutInner({ children }: DashboardLayoutProps) {
  const { experienceMode } = useDashboard();
  const isClassic = experienceMode === "CLASSIC";

  return (
    <ThemeProvider theme={experienceMode}>
      {/* Full viewport root — no scroll here */}
      <div
        className={`h-screen w-screen flex overflow-hidden text-slate-100 transition-colors duration-300 ${
          isClassic ? "bg-[#0a0a0a]" : "bg-[#070b14]"
        }`}
        data-mode={experienceMode}
      >
        {/* Sidebar — fixed height, never scrolls */}
        <Sidebar />

        {/* Right panel — topbar + scrollable content */}
        <div className="flex flex-col flex-1 min-w-0 h-full overflow-hidden">
          {/* Topbar — sticky, never scrolls */}
          <Topbar />

          {/* Scrollable content area only */}
          <main
            className={`flex-1 overflow-y-auto overflow-x-hidden transition-colors duration-300 ${
              isClassic ? "bg-[#0a0a0a]" : "bg-[#070b14]"
            }`}
          >
            {children}
          </main>
        </div>
      </div>
    </ThemeProvider>
  );
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  return (
    <DashboardProvider>
      <DashboardLayoutInner>{children}</DashboardLayoutInner>
    </DashboardProvider>
  );
}