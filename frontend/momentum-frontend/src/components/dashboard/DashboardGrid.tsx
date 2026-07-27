import type { Habit } from "../../pages/dashboard/Dashboard";
import StreakCard from "./cards/StreakCard";
import ProgressCard from "./cards/ProgressCard";
import XPCard from "./cards/XPCard";
import WeeklyProgressCard from "./cards/WeeklyProgressCard";
import QuickStatsCard from "./cards/QuickStatsCard";
import TodayHabitsCard from "./cards/TodayHabitsCard";
import ReminderCard from "./cards/ReminderCard";

type DashboardGridProps = {
    habits: Habit[];
};

export default function DashboardGrid({
                                          habits,
                                      }: DashboardGridProps) {
    return (
        <div className="flex flex-col gap-6">

            <div className="grid gap-6 lg:grid-cols-3">
                <StreakCard />
                <ProgressCard />
                <XPCard />
            </div>

            <div className="grid gap-6 lg:grid-cols-3 items-start">
                <div className="lg:col-span-2">
                    <WeeklyProgressCard />
                </div>

                <QuickStatsCard />
            </div>

            <div className="grid gap-6 lg:grid-cols-2 items-start">
                <TodayHabitsCard habits={habits} />
                <ReminderCard />
            </div>

        </div>
    );
}