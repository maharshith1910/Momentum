import { useState } from "react";

import DashboardHeader from "@/components/dashboard/DashboardHeader";
import DashboardGrid from "@/components/dashboard/DashboardGrid";
import FloatingAddHabit from "@/components/dashboard/FloatingAddHabit";
import type { Habit } from "@/types/habit";

export type Habit = {
    id: number;
    name: string;
    done: boolean;
};

export default function Dashboard() {

    const [habits, setHabits] = useState<Habit[]>([
        {
            id: 1,
            name: "Morning Workout",
            done: true,
        },
        {
            id: 2,
            name: "Read 20 Minutes",
            done: false,
        },
    ]);

    return (
        <>
            <DashboardHeader />

            <DashboardGrid
                habits={habits}
            />

            <FloatingAddHabit />
        </>
    );
}