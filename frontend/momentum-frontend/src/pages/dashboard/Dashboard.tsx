import DashboardGrid from "@/components/dashboard/DashboardGrid";
import FloatingAddHabit from "@/components/dashboard/FloatingAddHabit";
import { useDashboard } from "@/context/DashboardContext";

export default function Dashboard() {
  const { experienceMode } = useDashboard();
  const isClassic = experienceMode === "CLASSIC";

  return (
    <div className={`${isClassic ? "p-8 xl:p-10" : "p-6 xl:p-8"}`}>
      <DashboardGrid />
      <FloatingAddHabit />
    </div>
  );
}