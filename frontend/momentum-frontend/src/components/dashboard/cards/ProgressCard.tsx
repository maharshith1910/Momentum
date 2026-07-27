import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "@/components/ui/card.tsx";

import { Target } from "lucide-react";

export default function ProgressCard() {
    const progress = 78;

    return (
        <Card className="bg-slate-800 border-slate-700 h-40">

            <CardHeader className="flex flex-row items-center justify-between">

                <CardTitle className="text-white">
                    Today's Progress
                </CardTitle>

                <Target
                    className="text-indigo-400"
                    size={24}
                />

            </CardHeader>

            <CardContent>

                <h1 className="text-5xl font-black text-white">
                    {progress}%
                </h1>

                <div className="mt-5 h-3 overflow-hidden rounded-full bg-slate-700">

                    <div
                        className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-500"
                        style={{
                            width: `${progress}%`,
                        }}
                    />

                </div>

                <p className="mt-4 text-sm text-slate-400">
                    5 of 7 habits completed today
                </p>

            </CardContent>

        </Card>
    );
}