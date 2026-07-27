import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "../../ui/Card";

import { Clock3 } from "lucide-react";

const reminders = [
    {
        time: "7:00 AM",
        task: "Morning Workout",
    },
    {
        time: "2:00 PM",
        task: "Drink Water",
    },
    {
        time: "9:00 PM",
        task: "Read Book",
    },
];

export default function ReminderCard() {
    return (
        <Card className="bg-slate-800 border-slate-700 min-h-[300px]">

            <CardHeader>

                <CardTitle className="text-white">
                    Today's Schedule
                </CardTitle>

            </CardHeader>

            <CardContent className="space-y-5">

                {reminders.map((item) => (

                    <div
                        key={item.time}
                        className="flex items-center gap-4"
                    >

                        <div className="rounded-xl bg-indigo-500/10 p-3">

                            <Clock3
                                size={18}
                                className="text-indigo-400"
                            />

                        </div>

                        <div>

                            <h3 className="font-semibold text-white">
                                {item.task}
                            </h3>

                            <p className="text-sm text-slate-400">
                                {item.time}
                            </p>

                        </div>

                    </div>

                ))}

            </CardContent>

        </Card>
    );
}