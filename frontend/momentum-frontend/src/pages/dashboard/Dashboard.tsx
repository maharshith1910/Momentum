import DashboardHeader from "@/components/dashboard/DashboardHeader";
import DashboardGrid from "@/components/dashboard/DashboardGrid";
import FloatingAddHabit from "@/components/dashboard/FloatingAddHabit";

export default function Dashboard() {
    return (
        <>
            <DashboardHeader />

            <DashboardGrid />

            <FloatingAddHabit />
        </>
    );
}