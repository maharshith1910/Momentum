import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "@/components/ui/Card";

import { Checkbox } from "@/components/ui/checkbox";

import type { Habit } from "@/types/habit";

type TodayHabitsCardProps = {
    habits: Habit[];
};

export default function TodayHabitsCard({
                                            habits,
                                        }: TodayHabitsCardProps) {
    return (
        <Card className="bg-slate-800 border-slate-700 h-[320px]">

            <CardHeader>

                <CardTitle className="text-white">
                    Today's Habits
                </CardTitle>

            </CardHeader>

            <CardContent className="space-y-4">

                {habits.length === 0 ? (

                    <div className="flex h-48 items-center justify-center text-slate-400">
                        No habits for today.
                    </div>

                ) : (

                    habits.map((habit) => (

                        <div
                            key={habit.id}
                            className="flex items-center justify-between rounded-lg border border-slate-700 bg-slate-900/40 px-4 py-3 hover:border-indigo-500 transition-colors"
                        >

                            <div className="flex items-center gap-4">

                                <Checkbox checked={habit.done} />

                                <span
                                    className={
                                        habit.done
                                            ? "text-slate-400 line-through"
                                            : "text-white"
                                    }
                                >
                                    {habit.name}
                                </span>

                            </div>

                            {habit.done && (
                                <span className="text-xs text-green-400 font-medium">
                                    Completed
                                </span>
                            )}

                        </div>

                    ))

                )}

            </CardContent>

        </Card>
    );
}