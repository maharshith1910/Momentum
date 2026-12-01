package com.maharshith.backend.habit.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public class CreateHabitRequest {

    @NotBlank(message = "Habit name is required")
    @Size(max = 100, message = "Habit name cannot exceed 100 characters")
    private String name;

    @Size(max = 500, message = "Description cannot exceed 500 characters")
    private String description;

    @Size(max = 100, message = "Category cannot exceed 100 characters")
    private String category = "General";

    public CreateHabitRequest() {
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
        return category != null && !category.isBlank() ? category : "General";
    }

    public void setCategory(String category) {
        this.category = category;
    }
}
