import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "@/components/ui/card.tsx";

import { Star } from "lucide-react";

export default function XPCard() {
    const xp = 820;

    const level = 7;

    const nextLevel = 1000;

    const percent = (xp / nextLevel) * 100;

    return (
        <Card className="bg-slate-800 border-slate-700 h-40">

            <CardHeader className="flex flex-row items-center justify-between">

                <CardTitle className="text-white">
                    XP Level
                </CardTitle>

                <Star
                    className="text-yellow-400"
                    size={24}
                />

            </CardHeader>

            <CardContent>

                <div className="flex items-end gap-3">

                    <h1 className="text-5xl font-black text-white">
                        Lv.{level}
                    </h1>

                    <p className="mb-2 text-slate-400">
                        {xp} XP
                    </p>

                </div>

                <div className="mt-5 h-3 overflow-hidden rounded-full bg-slate-700">

                    <div
                        className="h-full rounded-full bg-gradient-to-r from-yellow-400 to-orange-500"
                        style={{
                            width: `${percent}%`,
                        }}
                    />

                </div>

                <p className="mt-4 text-sm text-slate-400">
                    {nextLevel - xp} XP until Level {level + 1}
                </p>

            </CardContent>

        </Card>
    );
}