import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";

import { Checkbox } from "@/components/ui/checkbox";

const habits = [
    { id: 1, name: "Morning Workout", done: true },
    { id: 2, name: "Read 20 Minutes", done: true },
    { id: 3, name: "Meditation", done: false },
    { id: 4, name: "Drink 3L Water", done: false },
];

export default function TodayHabitsCard() {
    return (
        <Card className="bg-slate-800 border-slate-700">

            <CardHeader>

                <CardTitle className="text-white">
                    Today's Habits
                </CardTitle>

            </CardHeader>

            <CardContent className="space-y-5">

                {habits.map((habit) => (

                    <div
                        key={habit.id}
                        className="flex items-center gap-4"
                    >

                        <Checkbox checked={habit.done} />

                        <span
                            className={
                                habit.done
                                    ? "text-slate-300 line-through"
                                    : "text-white"
                            }
                        >
                            {habit.name}
                        </span>

                    </div>

                ))}

            </CardContent>

        </Card>
    );
}