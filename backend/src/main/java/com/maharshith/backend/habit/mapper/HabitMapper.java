package com.maharshith.backend.habit.mapper;

import com.maharshith.backend.habit.dto.HabitResponse;
import com.maharshith.backend.habit.entity.Habit;
import org.springframework.stereotype.Component;

import java.time.LocalDate;

@Component
public class HabitMapper {

    public HabitResponse toResponse(Habit habit, boolean completedToday, LocalDate today) {
        int effectiveStreak = calculateEffectiveStreak(habit, today);
        return new HabitResponse(
                habit.getId(),
                habit.getName(),
                habit.getDescription(),
                habit.getCategory(),
                habit.isArchived(),
                completedToday,
                effectiveStreak,
                habit.getLongestStreak() != null ? habit.getLongestStreak() : 0,
                habit.getLastCompletedDate()
        );
    }

    public int calculateEffectiveStreak(Habit habit, LocalDate today) {
        if (habit == null || habit.getLastCompletedDate() == null || habit.getStreak() == null || habit.getStreak() <= 0) {
            return 0;
        }
        LocalDate yesterday = today.minusDays(1);
        if (habit.getLastCompletedDate().isBefore(yesterday)) {
            return 0;
        }
        return habit.getStreak();
    }
}
