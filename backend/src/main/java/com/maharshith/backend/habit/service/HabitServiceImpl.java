package com.maharshith.backend.habit.service;

import com.maharshith.backend.achievement.service.AchievementService;
import com.maharshith.backend.entity.User;
import com.maharshith.backend.exception.ResourceNotFoundException;
import com.maharshith.backend.habit.dto.*;
import com.maharshith.backend.habit.entity.Habit;
import com.maharshith.backend.habit.entity.HabitCompletion;
import com.maharshith.backend.habit.mapper.HabitMapper;
import com.maharshith.backend.habit.repository.HabitCompletionRepository;
import com.maharshith.backend.habit.repository.HabitRepository;
import org.springframework.stereotype.Service;

import java.time.Clock;
import java.time.LocalDate;
import java.time.ZoneId;
import java.time.ZoneOffset;
import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

@Service
public class HabitServiceImpl implements HabitService {

    private final HabitRepository habitRepository;
    private final HabitCompletionRepository habitCompletionRepository;
    private final AchievementService achievementService;
    private final HabitMapper habitMapper;
    private final Clock clock;

    public HabitServiceImpl(
            HabitRepository habitRepository,
            HabitCompletionRepository habitCompletionRepository,
            AchievementService achievementService,
            HabitMapper habitMapper,
            Clock clock) {
        this.habitRepository = habitRepository;
        this.habitCompletionRepository = habitCompletionRepository;
        this.achievementService = achievementService;
        this.habitMapper = habitMapper;
        this.clock = clock;
    }

    public LocalDate getTodayForUser(User user) {
        ZoneId zoneId;
        try {
            zoneId = ZoneId.of(user.getTimezone() != null ? user.getTimezone() : "UTC");
        } catch (Exception e) {
            zoneId = ZoneOffset.UTC;
        }
        return LocalDate.now(clock.withZone(zoneId));
    }

    @Override
    public HabitResponse createHabit(CreateHabitRequest request, User user) {
        Habit habit = new Habit(
                request.getName(),
                request.getDescription(),
                request.getCategory(),
                user);

        Habit savedHabit = habitRepository.save(habit);
        LocalDate today = getTodayForUser(user);
        return habitMapper.toResponse(savedHabit, false, today);
    }

    @Override
    public List<HabitResponse> getAllHabits(User user) {
        LocalDate today = getTodayForUser(user);
        Set<Long> completedIds = habitCompletionRepository.findByUserAndCompletedDate(user, today)
                .stream()
                .map(c -> c.getHabit().getId())
                .collect(Collectors.toSet());

        return habitRepository.findByUser(user)
                .stream()
                .map(habit -> habitMapper.toResponse(habit, completedIds.contains(habit.getId()), today))
                .toList();
    }

    @Override
    public HabitResponse getHabitById(Long id, User user) {
        Habit habit = habitRepository.findByIdAndUser(id, user)
                .orElseThrow(() -> new ResourceNotFoundException("Habit not found"));

        LocalDate today = getTodayForUser(user);
        boolean completed = habitCompletionRepository.existsByHabitAndCompletedDate(habit, today);
        return habitMapper.toResponse(habit, completed, today);
    }

    @Override
    public HabitResponse updateHabit(Long id, UpdateHabitRequest request, User user) {
        Habit habit = habitRepository.findByIdAndUser(id, user)
                .orElseThrow(() -> new ResourceNotFoundException("Habit not found"));

        habit.setName(request.getName());
        habit.setDescription(request.getDescription());
        if (request.getCategory() != null && !request.getCategory().isBlank()) {
            habit.setCategory(request.getCategory());
        }
        habit.setArchived(request.isArchived());

        Habit updatedHabit = habitRepository.save(habit);
        LocalDate today = getTodayForUser(user);
        boolean completed = habitCompletionRepository.existsByHabitAndCompletedDate(updatedHabit, today);
        return habitMapper.toResponse(updatedHabit, completed, today);
    }

    @Override
    public void deleteHabit(Long id, User user) {
        Habit habit = habitRepository.findByIdAndUser(id, user)
                .orElseThrow(() -> new ResourceNotFoundException("Habit not found"));

        habitRepository.delete(habit);
    }

    @Override
    public CompleteHabitResponse completeHabit(Long id, User user) {
        Habit habit = habitRepository.findByIdAndUser(id, user)
                .orElseThrow(() -> new ResourceNotFoundException("Habit not found"));

        LocalDate today = getTodayForUser(user);

        // Idempotent: already completed today
        if (habitCompletionRepository.existsByHabitAndCompletedDate(habit, today)) {
            return new CompleteHabitResponse(
                    habit.getId(),
                    habit.getName(),
                    true,
                    habitMapper.calculateEffectiveStreak(habit, today),
                    habit.getLongestStreak(),
                    habit.getLastCompletedDate(),
                    "Habit already completed today!");
        }

        int streak;
        int longestStreak = habit.getLongestStreak() != null ? habit.getLongestStreak() : 0;
        String message;

        // First completion
        if (habit.getLastCompletedDate() == null) {
            streak = 1;
            longestStreak = Math.max(longestStreak, 1);
            message = "Habit completed! 🔥";
        } else if (habit.getLastCompletedDate().equals(today.minusDays(1))) {
            // Consecutive day
            streak = (habit.getStreak() != null ? habit.getStreak() : 0) + 1;
            longestStreak = Math.max(longestStreak, streak);
            message = "Streak increased! 🔥";
        } else {
            // Gap between days -> restart streak
            streak = 1;
            longestStreak = Math.max(longestStreak, 1);
            message = "Streak restarted! Keep going! 💪";
        }

        habit.setCompleted(true);
        habit.setStreak(streak);
        habit.setLongestStreak(longestStreak);
        habit.setLastCompletedDate(today);
        habitRepository.save(habit);

        HabitCompletion completion = new HabitCompletion(habit, user, today);
        habitCompletionRepository.save(completion);

        achievementService.checkAchievements(user);

        return new CompleteHabitResponse(
                habit.getId(),
                habit.getName(),
                true,
                streak,
                longestStreak,
                today,
                message);
    }

    @Override
    public CompleteHabitResponse undoCompleteHabit(Long id, User user) {
        Habit habit = habitRepository.findByIdAndUser(id, user)
                .orElseThrow(() -> new ResourceNotFoundException("Habit not found"));

        LocalDate today = getTodayForUser(user);

        HabitCompletion completion = habitCompletionRepository.findByHabitAndCompletedDate(habit, today)
                .orElseThrow(() -> new ResourceNotFoundException("Habit is not completed today"));

        habitCompletionRepository.delete(completion);

        List<HabitCompletion> history = habitCompletionRepository.findByHabitOrderByCompletedDateAsc(habit);
        List<LocalDate> dates = history.stream()
                .map(HabitCompletion::getCompletedDate)
                .filter(d -> !d.equals(today))
                .distinct()
                .sorted()
                .toList();

        if (dates.isEmpty()) {
            habit.setLastCompletedDate(null);
            habit.setStreak(0);
            habit.setLongestStreak(0);
            habit.setCompleted(false);
        } else {
            LocalDate lastDate = dates.get(dates.size() - 1);
            habit.setLastCompletedDate(lastDate);

            int longest = 0;
            int running = 0;
            LocalDate prev = null;
            for (LocalDate d : dates) {
                if (prev == null || d.equals(prev.plusDays(1))) {
                    running++;
                } else {
                    running = 1;
                }
                if (running > longest) {
                    longest = running;
                }
                prev = d;
            }
            habit.setLongestStreak(longest);

            if (lastDate.equals(today.minusDays(1))) {
                habit.setStreak(running);
            } else {
                habit.setStreak(0);
            }
            habit.setCompleted(false);
        }

        habitRepository.save(habit);

        return new CompleteHabitResponse(
                habit.getId(),
                habit.getName(),
                false,
                habit.getStreak(),
                habit.getLongestStreak(),
                habit.getLastCompletedDate(),
                "Habit completion undone!");
    }

    @Override
    public List<HabitCompletionResponse> getCompletionHistory(User user) {
        return habitCompletionRepository
                .findByUserOrderByCompletedDateAsc(user)
                .stream()
                .map(completion -> new HabitCompletionResponse(
                        completion.getHabit().getId(),
                        completion.getHabit().getName(),
                        completion.getCompletedDate()))
                .toList();
    }
}