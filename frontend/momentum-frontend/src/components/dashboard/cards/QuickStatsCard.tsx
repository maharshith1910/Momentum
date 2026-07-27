import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";

export default function QuickStatsCard() {

    const stats = [
        { label: "Habits", value: 12 },
        { label: "Completed", value: 8 },
        { label: "Success", value: "67%" },
    ];

    return (
        <Card className="bg-slate-800 border-slate-700 h-fit p-6">

            <CardHeader>

                <CardTitle className="text-white">
                    Quick Stats
                </CardTitle>

            </CardHeader>

            <CardContent className="space-y-5">

                {stats.map((stat) => (

                    <div
                        key={stat.label}
                        className="flex items-center justify-between"
                    >

                        <span className="text-slate-400">
                            {stat.label}
                        </span>

                        <span className="text-xl font-bold text-white">
                            {stat.value}
                        </span>

                    </div>

                ))}

            </CardContent>

        </Card>
    );
}