package com.maharshith.backend.service;

import com.maharshith.backend.dto.UserRequestDTO;
import com.maharshith.backend.dto.UserResponseDTO;
import com.maharshith.backend.dto.UserUpdateRequestDTO;
import com.maharshith.backend.entity.Role;
import com.maharshith.backend.entity.User;
import com.maharshith.backend.exception.DuplicateResourceException;
import com.maharshith.backend.exception.ResourceNotFoundException;
import com.maharshith.backend.repository.UserRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.time.ZoneId;

@Service
public class UserService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public UserService(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    public UserResponseDTO createUser(UserRequestDTO userRequestDTO) {
        String normalizedEmail = userRequestDTO.getEmail() != null
                ? userRequestDTO.getEmail().trim().toLowerCase()
                : "";
        String username = userRequestDTO.getUsername() != null
                ? userRequestDTO.getUsername().trim()
                : "";

        if (userRepository.existsByEmail(normalizedEmail)) {
            throw new DuplicateResourceException("Email already in use");
        }

        if (userRepository.existsByUsername(username)) {
            throw new DuplicateResourceException("Username already in use");
        }

        User user = new User();
        user.setUsername(username);
        user.setEmail(normalizedEmail);
        user.setPassword(passwordEncoder.encode(userRequestDTO.getPassword()));
        user.setCreatedAt(LocalDateTime.now());
        user.setRole(Role.USER);
        user.setTimezone("UTC");

        User savedUser = userRepository.save(user);
        return mapToDTO(savedUser);
    }

    public UserResponseDTO getCurrentUser(User currentUser) {
        User user = userRepository.findById(currentUser.getId())
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        return mapToDTO(user);
    }

    public UserResponseDTO getUserById(Long id) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        return mapToDTO(user);
    }

    public UserResponseDTO updateCurrentUser(User currentUser, UserUpdateRequestDTO dto) {
        User user = userRepository.findById(currentUser.getId())
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        if (dto.getUsername() != null && !dto.getUsername().isBlank()) {
            String newUsername = dto.getUsername().trim();
            if (!newUsername.equalsIgnoreCase(user.getUsername()) && userRepository.existsByUsername(newUsername)) {
                throw new DuplicateResourceException("Username already in use");
            }
            user.setUsername(newUsername);
        }

        if (dto.getEmail() != null && !dto.getEmail().isBlank()) {
            String normalizedEmail = dto.getEmail().trim().toLowerCase();
            if (!normalizedEmail.equalsIgnoreCase(user.getEmail()) && userRepository.existsByEmail(normalizedEmail)) {
                throw new DuplicateResourceException("Email already in use");
            }
            user.setEmail(normalizedEmail);
        }

        if (dto.getTimezone() != null && !dto.getTimezone().isBlank()) {
            String rawTz = dto.getTimezone().trim();
            try {
                ZoneId zoneId = ZoneId.of(rawTz);
                user.setTimezone(zoneId.getId());
            } catch (Exception e) {
                throw new IllegalArgumentException("Invalid timezone: " + rawTz);
            }
        }

        String newPassword = dto.resolveNewPassword();
        if (newPassword != null && !newPassword.isBlank()) {
            if (dto.getCurrentPassword() == null || dto.getCurrentPassword().isBlank()) {
                throw new IllegalArgumentException("Current password is required to change password");
            }
            if (!passwordEncoder.matches(dto.getCurrentPassword(), user.getPassword())) {
                throw new IllegalArgumentException("Current password does not match");
            }
            user.setPassword(passwordEncoder.encode(newPassword));
        }

        User updatedUser = userRepository.save(user);
        return mapToDTO(updatedUser);
    }

    public void deleteCurrentUser(User currentUser) {
        userRepository.deleteById(currentUser.getId());
    }

    private UserResponseDTO mapToDTO(User user) {
        return new UserResponseDTO(
                user.getId(),
                user.getUsername(),
                user.getEmail(),
                user.getTimezone(),
                user.getCreatedAt()
        );
    }
}
