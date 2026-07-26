import { useState } from "react";

import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogFooter,
} from "@/components/ui/dialog.tsx";

import { Button } from "@/components/ui/button.tsx";
import { Input } from "@/components/ui/input";

type AddHabitDialogProps = {
    open: boolean;
    onOpenChange: (open: boolean) => void;
};

export default function AddHabitDialog({
                                           open,
                                           onOpenChange,
                                       }: AddHabitDialogProps) {

    const [habit, setHabit] = useState({
        name: "",
        category: "Fitness",
        reminder: "08:00",
        color: "#6366F1",
        notes: "",
    });
    function handleSave() {
        console.log(habit);
        onOpenChange(false);

        setHabit({
            name: "",
            category: "Fitness",
            reminder: "08:00",
            color: "#6366F1",
            notes: "",
        });     }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>

            <DialogContent className="bg-slate-900 border-slate-700">

                <DialogHeader>

                    <DialogTitle className="text-white">
                        Create New Habit
                    </DialogTitle>

                </DialogHeader>

                <Input
                    placeholder="Habit Name"
                    value={habit.name}
                    onChange={(e) =>
                        setHabit({
                            ...habit,
                            name: e.target.value,
                        })
                    }
                />
                <DialogFooter>

                    <Button
                        variant="outline"
                        onClick={() => onOpenChange(false)}
                    >
                        Cancel
                    </Button>

                    <Button
                        onClick={handleSave}
                    >
                        Save Habit
                    </Button>

                </DialogFooter>

            </DialogContent>

        </Dialog>
    );
}