import StreakCard from "./cards/StreakCard";
import ProgressCard from "./cards/ProgressCard";
import XPCard from "./cards/XPCard";
import WeeklyProgressCard from "./cards/WeeklyProgressCard";
import QuickStatsCard from "./cards/QuickStatsCard";
import TodayHabitsCard from "./cards/TodayHabitsCard";
import ReminderCard from "./cards/ReminderCard";

export default function DashboardGrid() {
    return (
        <div className="space-y-6">

            <div className="grid gap-6 lg:grid-cols-3">
                <StreakCard />
                <ProgressCard />
                <XPCard />
            </div>

            <div className="grid gap-6 lg:grid-cols-3">
                <WeeklyProgressCard />
                <QuickStatsCard />
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
                <TodayHabitsCard />
                <ReminderCard />
            </div>

        </div>
    );
}