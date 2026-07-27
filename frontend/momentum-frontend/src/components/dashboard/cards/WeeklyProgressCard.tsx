import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "@/components/ui/Card";

const data = [
    { day: "Mon", value: 70 },
    { day: "Tue", value: 85 },
    { day: "Wed", value: 60 },
    { day: "Thu", value: 90 },
    { day: "Fri", value: 75 },
    { day: "Sat", value: 100 },
    { day: "Sun", value: 80 },
];

export default function WeeklyProgressCard() {

    const max = 100;

    return (
        <Card className="bg-slate-800 border-slate-700 col-span-2 min-h-[260px]">

            <CardHeader>

                <CardTitle className="text-white">
                    Weekly Progress
                </CardTitle>

            </CardHeader>

            <CardContent>

                <div className="flex items-end justify-between h-64">

                    {data.map((item) => (

                        <div
                            key={item.day}
                            className="flex flex-col items-center gap-3"
                        >

                            <div
                                className="w-10 rounded-xl bg-gradient-to-t from-indigo-600 to-violet-500 transition-all hover:scale-105"
                                style={{
                                    height: `${(item.value / max) * 180}px`,
                                }}
                            />

                            <span className="text-slate-400 text-sm">
                                {item.day}
                            </span>

                        </div>

                    ))}

                </div>

            </CardContent>

        </Card>
    );
}