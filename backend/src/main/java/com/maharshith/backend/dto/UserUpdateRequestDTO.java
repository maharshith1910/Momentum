package com.maharshith.backend.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.Size;

public class UserUpdateRequestDTO {

    private String username;

    @Email(message = "Please enter valid email")
    private String email;

    private String timezone;

    private String currentPassword;

    @Size(min = 8, message = "Password must be at least 8 characters")
    private String newPassword;

    @Size(min = 8, message = "Password must be at least 8 characters")
    private String password;

    public UserUpdateRequestDTO() {
    }

    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getTimezone() {
        return timezone;
    }

    public void setTimezone(String timezone) {
        this.timezone = timezone;
    }

    public String getCurrentPassword() {
        return currentPassword;
    }

    public void setCurrentPassword(String currentPassword) {
        this.currentPassword = currentPassword;
    }

    public String getNewPassword() {
        return newPassword;
    }

    public void setNewPassword(String newPassword) {
        this.newPassword = newPassword;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public String resolveNewPassword() {
        if (newPassword != null && !newPassword.isBlank()) {
            return newPassword;
        }
        if (password != null && !password.isBlank()) {
            return password;
        }
        return null;
    }
}
