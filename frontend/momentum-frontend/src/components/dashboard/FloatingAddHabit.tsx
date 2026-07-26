import { useState } from "react";

import { Plus } from "lucide-react";

import { Button } from "@/components/ui/button.tsx";

import AddHabitDialog from "./AddHabitDialog";

export default function FloatingAddHabit() {

    const [open, setOpen] = useState(false);

    return (
        <>
            <div className="fixed bottom-8 right-8">

                <Button
                    size="icon"
                    className="h-16 w-16 rounded-full bg-indigo-600 hover:bg-indigo-700 shadow-2xl"
                    onClick={() => setOpen(true)}
                >
                    <Plus size={28} />
                </Button>

            </div>

            <AddHabitDialog
                open={open}
                onOpenChange={setOpen}
            />
        </>
    );
}