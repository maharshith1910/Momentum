package com.maharshith.backend.habit.service;

import com.maharshith.backend.achievement.service.AchievementService;
import com.maharshith.backend.entity.User;
import com.maharshith.backend.habit.dto.CompleteHabitResponse;
import com.maharshith.backend.habit.entity.Habit;
import com.maharshith.backend.habit.entity.HabitCompletion;
import com.maharshith.backend.habit.mapper.HabitMapper;
import com.maharshith.backend.habit.repository.HabitCompletionRepository;
import com.maharshith.backend.habit.repository.HabitRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.ArgumentCaptor;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.time.*;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
public class HabitServiceTest {

    @Mock
    private HabitRepository habitRepository;

    @Mock
    private HabitCompletionRepository habitCompletionRepository;

    @Mock
    private AchievementService achievementService;

    private HabitMapper habitMapper;

    @BeforeEach
    void setUp() {
        habitMapper = new HabitMapper();
    }

    private HabitServiceImpl createServiceWithFixedClock(Instant instant, ZoneId zoneId) {
        Clock clock = Clock.fixed(instant, zoneId);
        return new HabitServiceImpl(
                habitRepository,
                habitCompletionRepository,
                achievementService,
                habitMapper,
                clock
        );
    }

    @Test
    void firstCompletion_createsCompletionAndSetsStreakToOne() {
        Instant now = Instant.parse("2026-11-15T10:00:00Z");
        HabitServiceImpl service = createServiceWithFixedClock(now, ZoneOffset.UTC);

        User user = new User();
        user.setId(1L);
        user.setTimezone("UTC");

        Habit habit = new Habit("Exercise", "Morning run", "Fitness", user);
        habit.setId(10L);
        habit.setStreak(0);
        habit.setLongestStreak(0);
        habit.setLastCompletedDate(null);

        when(habitRepository.findByIdAndUser(10L, user)).thenReturn(Optional.of(habit));
        when(habitCompletionRepository.existsByHabitAndCompletedDate(habit, LocalDate.of(2026, 11, 15))).thenReturn(false);
        when(habitRepository.save(any(Habit.class))).thenAnswer(invocation -> invocation.getArgument(0));

        CompleteHabitResponse response = service.completeHabit(10L, user);

        assertThat(response.isCompleted()).isTrue();
        assertThat(response.getStreak()).isEqualTo(1);
        assertThat(response.getLongestStreak()).isEqualTo(1);
        assertThat(response.getLastCompletedDate()).isEqualTo(LocalDate.of(2026, 11, 15));
        assertThat(response.getMessage()).contains("Habit completed!");

        verify(habitCompletionRepository).save(any(HabitCompletion.class));
        verify(achievementService).checkAchievements(user);
    }

    @Test
    void consecutiveDays_incrementsStreakAndLongestStreak() {
        Instant now = Instant.parse("2026-11-15T12:00:00Z");
        HabitServiceImpl service = createServiceWithFixedClock(now, ZoneOffset.UTC);

        User user = new User();
        user.setId(1L);
        user.setTimezone("UTC");

        Habit habit = new Habit("Read Book", "30 pages", "Learning", user);
        habit.setId(20L);
        habit.setStreak(3);
        habit.setLongestStreak(3);
        habit.setLastCompletedDate(LocalDate.of(2026, 11, 14)); // yesterday

        when(habitRepository.findByIdAndUser(20L, user)).thenReturn(Optional.of(habit));
        when(habitCompletionRepository.existsByHabitAndCompletedDate(habit, LocalDate.of(2026, 11, 15))).thenReturn(false);
        when(habitRepository.save(any(Habit.class))).thenAnswer(invocation -> invocation.getArgument(0));

        CompleteHabitResponse response = service.completeHabit(20L, user);

        assertThat(response.isCompleted()).isTrue();
        assertThat(response.getStreak()).isEqualTo(4);
        assertThat(response.getLongestStreak()).isEqualTo(4);
        assertThat(response.getLastCompletedDate()).isEqualTo(LocalDate.of(2026, 11, 15));
        assertThat(response.getMessage()).contains("Streak increased!");
    }

    @Test
    void aGap_resetsStreakToOneWhileKeepingLongestStreak() {
        Instant now = Instant.parse("2026-11-15T12:00:00Z");
        HabitServiceImpl service = createServiceWithFixedClock(now, ZoneOffset.UTC);

        User user = new User();
        user.setId(1L);
        user.setTimezone("UTC");

        Habit habit = new Habit("Meditate", "10 mins", "Wellness", user);
        habit.setId(30L);
        habit.setStreak(5);
        habit.setLongestStreak(5);
        habit.setLastCompletedDate(LocalDate.of(2026, 11, 13)); // gap of 2 days

        when(habitRepository.findByIdAndUser(30L, user)).thenReturn(Optional.of(habit));
        when(habitCompletionRepository.existsByHabitAndCompletedDate(habit, LocalDate.of(2026, 11, 15))).thenReturn(false);
        when(habitRepository.save(any(Habit.class))).thenAnswer(invocation -> invocation.getArgument(0));

        CompleteHabitResponse response = service.completeHabit(30L, user);

        assertThat(response.isCompleted()).isTrue();
        assertThat(response.getStreak()).isEqualTo(1);
        assertThat(response.getLongestStreak()).isEqualTo(5);
        assertThat(response.getLastCompletedDate()).isEqualTo(LocalDate.of(2026, 11, 15));
        assertThat(response.getMessage()).contains("Streak restarted!");
    }

    @Test
    void duplicateSameDayCompletion_isIdempotent() {
        Instant now = Instant.parse("2026-11-15T12:00:00Z");
        HabitServiceImpl service = createServiceWithFixedClock(now, ZoneOffset.UTC);

        User user = new User();
        user.setId(1L);
        user.setTimezone("UTC");

        Habit habit = new Habit("Hydrate", "Drink 2L water", "Health", user);
        habit.setId(40L);
        habit.setStreak(2);
        habit.setLongestStreak(2);
        habit.setLastCompletedDate(LocalDate.of(2026, 11, 15));

        when(habitRepository.findByIdAndUser(40L, user)).thenReturn(Optional.of(habit));
        when(habitCompletionRepository.existsByHabitAndCompletedDate(habit, LocalDate.of(2026, 11, 15))).thenReturn(true);

        CompleteHabitResponse response = service.completeHabit(40L, user);

        assertThat(response.isCompleted()).isTrue();
        assertThat(response.getStreak()).isEqualTo(2);
        assertThat(response.getMessage()).isEqualTo("Habit already completed today!");

        verify(habitCompletionRepository, never()).save(any(HabitCompletion.class));
        verify(habitRepository, never()).save(any(Habit.class));
    }

    @Test
    void undo_removesTodayCompletionAndRecomputesStreaks() {
        Instant now = Instant.parse("2026-11-15T14:00:00Z");
        HabitServiceImpl service = createServiceWithFixedClock(now, ZoneOffset.UTC);

        User user = new User();
        user.setId(1L);
        user.setTimezone("UTC");

        Habit habit = new Habit("Exercise", "Workout", "Fitness", user);
        habit.setId(50L);
        habit.setStreak(3);
        habit.setLongestStreak(3);
        habit.setLastCompletedDate(LocalDate.of(2026, 11, 15));

        LocalDate today = LocalDate.of(2026, 11, 15);
        HabitCompletion todayCompletion = new HabitCompletion(habit, user, today);

        when(habitRepository.findByIdAndUser(50L, user)).thenReturn(Optional.of(habit));
        when(habitCompletionRepository.findByHabitAndCompletedDate(habit, today))
                .thenReturn(Optional.of(todayCompletion));

        List<HabitCompletion> history = List.of(
                new HabitCompletion(habit, user, LocalDate.of(2026, 11, 13)),
                new HabitCompletion(habit, user, LocalDate.of(2026, 11, 14)),
                todayCompletion
        );
        when(habitCompletionRepository.findByHabitOrderByCompletedDateAsc(habit)).thenReturn(history);
        when(habitRepository.save(any(Habit.class))).thenAnswer(invocation -> invocation.getArgument(0));

        CompleteHabitResponse response = service.undoCompleteHabit(50L, user);

        assertThat(response.isCompleted()).isFalse();
        assertThat(response.getLastCompletedDate()).isEqualTo(LocalDate.of(2026, 11, 14));
        assertThat(response.getStreak()).isEqualTo(2); // Consecutive up to yesterday
        assertThat(response.getLongestStreak()).isEqualTo(2);
        assertThat(response.getMessage()).isEqualTo("Habit completion undone!");

        verify(habitCompletionRepository).delete(todayCompletion);
    }

    @Test
    void timezoneDayBoundary_computesTodayInUserZone() {
        // 2026-11-15T22:30:00Z is:
        // 2026-11-15 17:30 in America/New_York (UTC-5) -> Date is 2026-11-15
        // 2026-11-16 07:30 in Asia/Tokyo (UTC+9)      -> Date is 2026-11-16
        Instant boundaryInstant = Instant.parse("2026-11-15T22:30:00Z");
        HabitServiceImpl service = createServiceWithFixedClock(boundaryInstant, ZoneOffset.UTC);

        User nyUser = new User();
        nyUser.setId(100L);
        nyUser.setTimezone("America/New_York");

        User tokyoUser = new User();
        tokyoUser.setId(200L);
        tokyoUser.setTimezone("Asia/Tokyo");

        LocalDate nyToday = service.getTodayForUser(nyUser);
        LocalDate tokyoToday = service.getTodayForUser(tokyoUser);

        assertThat(nyToday).isEqualTo(LocalDate.of(2026, 11, 15));
        assertThat(tokyoToday).isEqualTo(LocalDate.of(2026, 11, 16));

        // When tokyoUser completes habit at this instant, it's saved for 2026-11-16
        Habit tokyoHabit = new Habit("Tokyo Habit", "Early morning", "Fitness", tokyoUser);
        tokyoHabit.setId(201L);

        when(habitRepository.findByIdAndUser(201L, tokyoUser)).thenReturn(Optional.of(tokyoHabit));
        when(habitCompletionRepository.existsByHabitAndCompletedDate(tokyoHabit, tokyoToday)).thenReturn(false);
        when(habitRepository.save(any(Habit.class))).thenAnswer(invocation -> invocation.getArgument(0));

        CompleteHabitResponse tokyoResponse = service.completeHabit(201L, tokyoUser);

        assertThat(tokyoResponse.getLastCompletedDate()).isEqualTo(LocalDate.of(2026, 11, 16));

        ArgumentCaptor<HabitCompletion> captor = ArgumentCaptor.forClass(HabitCompletion.class);
        verify(habitCompletionRepository).save(captor.capture());
        assertThat(captor.getValue().getCompletedDate()).isEqualTo(LocalDate.of(2026, 11, 16));
    }

    @Test
    void streakMapper_resetsEffectiveStreakToZeroIfOlderThanYesterday() {
        LocalDate today = LocalDate.of(2026, 11, 15);

        Habit habitYesterday = new Habit();
        habitYesterday.setStreak(5);
        habitYesterday.setLastCompletedDate(LocalDate.of(2026, 11, 14));
        assertThat(habitMapper.calculateEffectiveStreak(habitYesterday, today)).isEqualTo(5);

        Habit habitToday = new Habit();
        habitToday.setStreak(5);
        habitToday.setLastCompletedDate(LocalDate.of(2026, 11, 15));
        assertThat(habitMapper.calculateEffectiveStreak(habitToday, today)).isEqualTo(5);

        Habit habitBeforeYesterday = new Habit();
        habitBeforeYesterday.setStreak(5);
        habitBeforeYesterday.setLastCompletedDate(LocalDate.of(2026, 11, 13));
        assertThat(habitMapper.calculateEffectiveStreak(habitBeforeYesterday, today)).isEqualTo(0);

        Habit habitNoCompletion = new Habit();
        habitNoCompletion.setStreak(0);
        habitNoCompletion.setLastCompletedDate(null);
        assertThat(habitMapper.calculateEffectiveStreak(habitNoCompletion, today)).isEqualTo(0);
    }
}
