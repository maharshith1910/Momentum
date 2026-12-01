package com.maharshith.backend.habit.entity;

import com.maharshith.backend.entity.User;
import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
@Table(
        name = "habits",
        indexes = {
                @Index(name = "idx_habits_user_id", columnList = "user_id")
        }
)
public class Habit {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    @Column(length = 500)
    private String description;

    @Column(nullable = false)
    private String category = "General";

    @Column(nullable = false)
    private boolean archived = false;

    @Column(nullable = false)
    private boolean completed = false;

    @Column(nullable = false)
    private Integer streak = 0;

    @Column(nullable = false)
    private Integer longestStreak = 0;

    private LocalDate lastCompletedDate;

    @Column(nullable = false)
    private LocalDate createdAt;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    public Habit() {
    }

    public Habit(String name, String description, User user) {
        this(name, description, "General", user);
    }

    public Habit(String name, String description, String category, User user) {
        this.name = name;
        this.description = description;
        this.category = (category != null && !category.isBlank()) ? category.trim() : "General";
        this.archived = false;
        this.user = user;
        this.completed = false;
        this.createdAt = LocalDate.now();
        this.streak = 0;
        this.longestStreak = 0;
        this.lastCompletedDate = null;
    }

    @PrePersist
    public void prePersist() {
        if (createdAt == null) {
            createdAt = LocalDate.now();
        }
        if (category == null || category.isBlank()) {
            category = "General";
        }
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getCategory() {
        return category != null ? category : "General";
    }

    public void setCategory(String category) {
        this.category = (category != null && !category.isBlank()) ? category.trim() : "General";
    }

    public boolean isArchived() {
        return archived;
    }

    public void setArchived(boolean archived) {
        this.archived = archived;
    }

    public boolean isCompleted() {
        return completed;
    }

    public void setCompleted(boolean completed) {
        this.completed = completed;
    }

    public Integer getStreak() {
        return streak != null ? streak : 0;
    }

    public void setStreak(Integer streak) {
        this.streak = streak;
    }

    public Integer getLongestStreak() {
        return longestStreak != null ? longestStreak : 0;
    }

    public void setLongestStreak(Integer longestStreak) {
        this.longestStreak = longestStreak;
    }

    public LocalDate getLastCompletedDate() {
        return lastCompletedDate;
    }

    public void setLastCompletedDate(LocalDate lastCompletedDate) {
        this.lastCompletedDate = lastCompletedDate;
    }

    public LocalDate getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDate createdAt) {
        this.createdAt = createdAt;
    }

    public User getUser() {
        return user;
    }

    public void setUser(User user) {
        this.user = user;
    }
}
