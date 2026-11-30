package com.maharshith.backend.habit.repository;

import com.maharshith.backend.entity.User;
import com.maharshith.backend.habit.entity.Habit;
import com.maharshith.backend.habit.entity.HabitCompletion;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

public interface HabitCompletionRepository extends JpaRepository<HabitCompletion, Long> {

    List<HabitCompletion> findByUser(User user);

    List<HabitCompletion> findByUserOrderByCompletedDateAsc(User user);

    List<HabitCompletion> findByUserAndCompletedDate(User user, LocalDate completedDate);

    List<HabitCompletion> findByHabitOrderByCompletedDateAsc(Habit habit);

    Optional<HabitCompletion> findByHabitAndCompletedDate(Habit habit, LocalDate completedDate);

    boolean existsByHabitAndCompletedDate(Habit habit, LocalDate completedDate);

    List<HabitCompletion> findByUserAndCompletedDateBetween(
            User user,
            LocalDate start,
            LocalDate end
    );
}
