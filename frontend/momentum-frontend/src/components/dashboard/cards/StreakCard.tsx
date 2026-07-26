import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "@/components/ui/card.tsx";

import { Flame } from "lucide-react";

export default function StreakCard() {

    const currentStreak = 12;
    const bestStreak = 28;

    return (
        <Card className="bg-slate-800 border-slate-700">

            <CardHeader className="flex flex-row items-center justify-between">

                <CardTitle className="text-white">
                    Current Streak
                </CardTitle>

                <Flame
                    className="text-orange-500"
                    size={24}
                />

            </CardHeader>

            <CardContent>

                <div className="flex items-end gap-3">

                    <h1 className="text-5xl font-black text-white">
                        {currentStreak}
                    </h1>

                    <p className="mb-2 text-slate-400">
                        Days
                    </p>

                </div>

                <div className="mt-5 flex items-center justify-between">

                    <span className="rounded-full bg-green-500/10 px-3 py-1 text-sm text-green-400">
                        +3 this week
                    </span>

                    <span className="text-sm text-slate-400">
                        Best: {bestStreak} Days
                    </span>

                </div>

            </CardContent>

        </Card>
    );
}