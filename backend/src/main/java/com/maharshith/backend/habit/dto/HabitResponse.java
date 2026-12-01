package com.maharshith.backend.habit.dto;

import java.time.LocalDate;

public class HabitResponse {

    private Long id;
    private String name;
    private String description;
    private String category;
    private boolean archived;
    private boolean completed;
    private Integer streak;
    private Integer longestStreak;
    private LocalDate lastCompletedDate;

    public HabitResponse() {
    }

    public HabitResponse(
            Long id,
            String name,
            String description,
            String category,
            boolean archived,
            boolean completed,
            Integer streak,
            Integer longestStreak,
            LocalDate lastCompletedDate
    ) {
        this.id = id;
        this.name = name;
        this.description = description;
        this.category = category;
        this.archived = archived;
        this.completed = completed;
        this.streak = streak;
        this.longestStreak = longestStreak;
        this.lastCompletedDate = lastCompletedDate;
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
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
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

    public boolean isCompletedToday() {
        return completed;
    }

    public void setCompletedToday(boolean completedToday) {
        this.completed = completedToday;
    }

    public Integer getStreak() {
        return streak;
    }

    public void setStreak(Integer streak) {
        this.streak = streak;
    }

    public Integer getLongestStreak() {
        return longestStreak;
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
}
