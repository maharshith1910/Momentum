package com.maharshith.backend.habit.entity;

import com.maharshith.backend.entity.User;
import jakarta.persistence.*;

import java.time.LocalDate;

@Entity
@Table(
        name = "habit_completions",
        uniqueConstraints = {
                @UniqueConstraint(name = "uk_habit_completion_habit_date", columnNames = {"habit_id", "completed_date"})
        },
        indexes = {
                @Index(name = "idx_habit_completions_user_date", columnList = "user_id, completed_date")
        }
)
public class HabitCompletion {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "habit_id", nullable = false)
    private Habit habit;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @Column(nullable = false)
    private LocalDate completedDate;

    public HabitCompletion() {
    }

    public HabitCompletion(Habit habit, User user, LocalDate completedDate) {
        this.habit = habit;
        this.user = user;
        this.completedDate = completedDate;
    }

    public Long getId() {
        return id;
    }

    public Habit getHabit() {
        return habit;
    }

    public void setHabit(Habit habit) {
        this.habit = habit;
    }

    public User getUser() {
        return user;
    }

    public void setUser(User user) {
        this.user = user;
    }

    public LocalDate getCompletedDate() {
        return completedDate;
    }

    public void setCompletedDate(LocalDate completedDate) {
        this.completedDate = completedDate;
    }
}
