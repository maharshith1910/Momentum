package com.maharshith.backend;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.maharshith.backend.auth.jwt.JwtService;
import com.maharshith.backend.auth.security.CustomUserDetails;
import com.maharshith.backend.auth.security.LoginRateLimiterService;
import com.maharshith.backend.dto.UserRequestDTO;
import com.maharshith.backend.dto.UserUpdateRequestDTO;
import com.maharshith.backend.entity.Role;
import com.maharshith.backend.entity.User;
import com.maharshith.backend.habit.dto.CreateHabitRequest;
import com.maharshith.backend.habit.repository.HabitRepository;
import com.maharshith.backend.repository.UserRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;

import java.util.Collection;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
public class SecurityHardeningTests {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private HabitRepository habitRepository;

    @Autowired
    private LoginRateLimiterService rateLimiterService;

    private final ObjectMapper objectMapper = new ObjectMapper();

    @BeforeEach
    void setUp() {
        rateLimiterService.clearAll();
        habitRepository.deleteAll();
        userRepository.deleteAll();
    }

    @Test
    void unauthenticatedGetHabitsReturns401() throws Exception {
        mockMvc.perform(get("/api/habits")
                        .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isUnauthorized())
                .andExpect(jsonPath("$.status").value(401))
                .andExpect(jsonPath("$.error").value("Unauthorized"));
    }

    @Test
    void duplicateRegistrationReturns409() throws Exception {
        UserRequestDTO user1 = new UserRequestDTO();
        user1.setUsername("duplicateUser");
        user1.setEmail("duplicate@example.com");
        user1.setPassword("Password123!");

        mockMvc.perform(post("/api/users")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(user1)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.email").value("duplicate@example.com"));

        // Duplicate email (different case)
        UserRequestDTO duplicateEmail = new UserRequestDTO();
        duplicateEmail.setUsername("otherUser");
        duplicateEmail.setEmail("DUPLICATE@EXAMPLE.COM");
        duplicateEmail.setPassword("Password123!");

        mockMvc.perform(post("/api/users")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(duplicateEmail)))
                .andExpect(status().isConflict())
                .andExpect(jsonPath("$.status").value(409));

        // Duplicate username
        UserRequestDTO duplicateUsername = new UserRequestDTO();
        duplicateUsername.setUsername("duplicateUser");
        duplicateUsername.setEmail("other@example.com");
        duplicateUsername.setPassword("Password123!");

        mockMvc.perform(post("/api/users")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(duplicateUsername)))
                .andExpect(status().isConflict())
                .andExpect(jsonPath("$.status").value(409));
    }

    @Test
    void wrongPasswordLoginReturns401() throws Exception {
        UserRequestDTO registerRequest = new UserRequestDTO();
        registerRequest.setUsername("loginUser");
        registerRequest.setEmail("login@example.com");
        registerRequest.setPassword("CorrectPassword123!");

        mockMvc.perform(post("/api/users")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(registerRequest)))
                .andExpect(status().isCreated());

        String badLoginJson = """
                {
                    "email": "login@example.com",
                    "password": "WrongPassword456!"
                }
                """;

        mockMvc.perform(post("/api/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(badLoginJson))
                .andExpect(status().isUnauthorized())
                .andExpect(jsonPath("$.status").value(401))
                .andExpect(jsonPath("$.error").value("Unauthorized"));
    }

    @Test
    void userACannotReadUserBHabitReturns404() throws Exception {
        // Register User A
        UserRequestDTO userA = new UserRequestDTO();
        userA.setUsername("userA");
        userA.setEmail("usera@example.com");
        userA.setPassword("Password123!");
        mockMvc.perform(post("/api/users")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(userA)))
                .andExpect(status().isCreated());

        // Register User B
        UserRequestDTO userB = new UserRequestDTO();
        userB.setUsername("userB");
        userB.setEmail("userb@example.com");
        userB.setPassword("Password123!");
        mockMvc.perform(post("/api/users")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(userB)))
                .andExpect(status().isCreated());

        // Login User A
        String tokenA = loginAndGetToken("usera@example.com", "Password123!");

        // Login User B
        String tokenB = loginAndGetToken("userb@example.com", "Password123!");

        // User B creates a habit
        CreateHabitRequest habitRequest = new CreateHabitRequest();
        habitRequest.setName("User B Private Habit");
        habitRequest.setDescription("Secret workout plan");

        MvcResult createResult = mockMvc.perform(post("/api/habits")
                        .header("Authorization", "Bearer " + tokenB)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(habitRequest)))
                .andExpect(status().isOk())
                .andReturn();

        JsonNode habitJson = objectMapper.readTree(createResult.getResponse().getContentAsString());
        long habitId = habitJson.get("id").asLong();

        // User A attempts to read User B's habit -> 404
        mockMvc.perform(get("/api/habits/" + habitId)
                        .header("Authorization", "Bearer " + tokenA)
                        .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.status").value(404));
    }

    @Test
    void rateLimitingAfter5FailedLoginsReturns429() throws Exception {
        UserRequestDTO user = new UserRequestDTO();
        user.setUsername("rateLimitUser");
        user.setEmail("ratelimit@example.com");
        user.setPassword("ValidPassword123!");

        mockMvc.perform(post("/api/users")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(user)))
                .andExpect(status().isCreated());

        String badLoginJson = """
                {
                    "email": "ratelimit@example.com",
                    "password": "WrongPassword!"
                }
                """;

        // 5 consecutive failures return 401
        for (int i = 0; i < 5; i++) {
            mockMvc.perform(post("/api/auth/login")
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(badLoginJson))
                    .andExpect(status().isUnauthorized());
        }

        // 6th attempt should be blocked with 429
        mockMvc.perform(post("/api/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(badLoginJson))
                .andExpect(status().isTooManyRequests())
                .andExpect(jsonPath("$.status").value(429));
    }

    @Test
    void jwtServiceStartupFailsOnShortSecret() {
        assertThatThrownBy(() -> new JwtService("short-secret-less-than-32-b", 86400000))
                .isInstanceOf(IllegalStateException.class)
                .hasMessageContaining("shorter than 32 bytes");
    }

    @Test
    void userMeEndpointsWorkAndProtectPasswordUpdate() throws Exception {
        UserRequestDTO user = new UserRequestDTO();
        user.setUsername("profileUser");
        user.setEmail("profile@example.com");
        user.setPassword("OldPassword123!");

        mockMvc.perform(post("/api/users")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(user)))
                .andExpect(status().isCreated());

        String token = loginAndGetToken("profile@example.com", "OldPassword123!");

        // GET /api/users/me
        mockMvc.perform(get("/api/users/me")
                        .header("Authorization", "Bearer " + token))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.email").value("profile@example.com"))
                .andExpect(jsonPath("$.username").value("profileUser"));

        // PUT /api/users/me with wrong current password should fail
        UserUpdateRequestDTO badUpdate = new UserUpdateRequestDTO();
        badUpdate.setCurrentPassword("IncorrectCurrentPassword");
        badUpdate.setNewPassword("BrandNewPassword123!");

        mockMvc.perform(put("/api/users/me")
                        .header("Authorization", "Bearer " + token)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(badUpdate)))
                .andExpect(status().isBadRequest());

        // PUT /api/users/me with correct current password should succeed
        UserUpdateRequestDTO goodUpdate = new UserUpdateRequestDTO();
        goodUpdate.setCurrentPassword("OldPassword123!");
        goodUpdate.setNewPassword("BrandNewPassword123!");
        goodUpdate.setUsername("updatedProfileUser");

        mockMvc.perform(put("/api/users/me")
                        .header("Authorization", "Bearer " + token)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(goodUpdate)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.username").value("updatedProfileUser"));

        // Can log in with new password
        loginAndGetToken("profile@example.com", "BrandNewPassword123!");

        // Cannot log in with old password
        String oldLoginJson = """
                {
                    "email": "profile@example.com",
                    "password": "OldPassword123!"
                }
                """;
        mockMvc.perform(post("/api/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(oldLoginJson))
                .andExpect(status().isUnauthorized());
    }

    @Test
    void userRoleAuthoritiesAreExposed() {
        User user = new User();
        user.setUsername("adminUser");
        user.setEmail("admin@example.com");
        user.setRole(Role.ADMIN);

        CustomUserDetails userDetails = new CustomUserDetails(user);
        Collection<? extends GrantedAuthority> authorities = userDetails.getAuthorities();

        assertThat(authorities).hasSize(1);
        assertThat(authorities.iterator().next().getAuthority()).isEqualTo("ROLE_ADMIN");

        User standardUser = new User();
        standardUser.setRole(Role.USER);
        CustomUserDetails standardDetails = new CustomUserDetails(standardUser);
        assertThat(standardDetails.getAuthorities().iterator().next().getAuthority()).isEqualTo("ROLE_USER");
    }

    private String loginAndGetToken(String email, String password) throws Exception {
        String loginJson = String.format("""
                {
                    "email": "%s",
                    "password": "%s"
                }
                """, email, password);

        MvcResult loginResult = mockMvc.perform(post("/api/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(loginJson))
                .andExpect(status().isOk())
                .andReturn();

        JsonNode responseNode = objectMapper.readTree(loginResult.getResponse().getContentAsString());
        return responseNode.get("token").asText();
    }
}
