import {
  UserProfile,
  BodyAssessment,
  MuscleAssessment,
  DailyMetrics,
  NutritionLog,
  WorkoutProgram,
  OnboardingProgress,
  CachedFoodItem,
  formatDate,
} from "./types";

const KEYS = {
  PROFILE: "fitapp_profile",
  BODY_ASSESSMENTS: "fitapp_body_assessments",
  MUSCLE_ASSESSMENTS: "fitapp_muscle_assessments",
  DAILY_METRICS: "fitapp_daily_metrics",
  NUTRITION_LOGS: "fitapp_nutrition_logs",
  WORKOUT_PROGRAMS: "fitapp_workout_programs",
  ONBOARDING: "fitapp_onboarding",
  FOOD_CACHE: "fitapp_food_cache",
};

function get<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function set(key: string, value: unknown): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(key, JSON.stringify(value));
}

// Profile
export function getProfile(): UserProfile | null {
  return get<UserProfile | null>(KEYS.PROFILE, null);
}
export function saveProfile(profile: UserProfile): void {
  set(KEYS.PROFILE, { ...profile, updatedAt: new Date().toISOString() });
}
export function deleteProfile(): void {
  Object.values(KEYS).forEach((k) => localStorage.removeItem(k));
}

// Onboarding
export function getOnboarding(): OnboardingProgress {
  return get<OnboardingProgress>(KEYS.ONBOARDING, {
    currentStep: 0,
    completedSteps: [],
    isComplete: false,
  });
}
export function saveOnboarding(progress: OnboardingProgress): void {
  set(KEYS.ONBOARDING, progress);
}

// Body Assessments
export function getBodyAssessments(): BodyAssessment[] {
  return get<BodyAssessment[]>(KEYS.BODY_ASSESSMENTS, []);
}
export function saveBodyAssessment(a: BodyAssessment): void {
  const all = getBodyAssessments();
  all.push(a);
  set(KEYS.BODY_ASSESSMENTS, all);
}

// Muscle Assessments
export function getMuscleAssessments(): MuscleAssessment[] {
  return get<MuscleAssessment[]>(KEYS.MUSCLE_ASSESSMENTS, []);
}
export function saveMuscleAssessment(a: MuscleAssessment): void {
  const all = getMuscleAssessments();
  all.push(a);
  set(KEYS.MUSCLE_ASSESSMENTS, all);
}
export function getLatestMuscleAssessment(): MuscleAssessment | null {
  const all = getMuscleAssessments();
  return all.length > 0 ? all[all.length - 1] : null;
}

// Daily Metrics
export function getAllDailyMetrics(): DailyMetrics[] {
  return get<DailyMetrics[]>(KEYS.DAILY_METRICS, []);
}
export function getDailyMetrics(date: string): DailyMetrics | null {
  return getAllDailyMetrics().find((m) => m.date === date) ?? null;
}
export function saveDailyMetrics(metrics: DailyMetrics): void {
  const all = getAllDailyMetrics();
  const idx = all.findIndex((m) => m.date === metrics.date);
  if (idx >= 0) all[idx] = metrics;
  else all.push(metrics);
  set(KEYS.DAILY_METRICS, all);
}
export function getRecentDailyMetrics(days: number): DailyMetrics[] {
  const all = getAllDailyMetrics();
  const today = new Date();
  const results: DailyMetrics[] = [];
  for (let i = 0; i < days; i++) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    const dateStr = formatDate(d);
    const m = all.find((x) => x.date === dateStr);
    if (m) results.push(m);
  }
  return results;
}

// Nutrition Logs
export function getNutritionLogs(date?: string): NutritionLog[] {
  const all = get<NutritionLog[]>(KEYS.NUTRITION_LOGS, []);
  if (date) return all.filter((l) => l.date === date);
  return all;
}
export function saveNutritionLog(log: NutritionLog): void {
  const all = get<NutritionLog[]>(KEYS.NUTRITION_LOGS, []);
  const idx = all.findIndex((l) => l.id === log.id);
  if (idx >= 0) all[idx] = log;
  else all.push(log);
  set(KEYS.NUTRITION_LOGS, all);
}
export function deleteNutritionLog(id: string): void {
  const all = get<NutritionLog[]>(KEYS.NUTRITION_LOGS, []);
  set(
    KEYS.NUTRITION_LOGS,
    all.filter((l) => l.id !== id)
  );
}

// Workout Programs
export function getWorkoutPrograms(): WorkoutProgram[] {
  return get<WorkoutProgram[]>(KEYS.WORKOUT_PROGRAMS, []);
}
export function getActiveProgram(): WorkoutProgram | null {
  return getWorkoutPrograms().find((p) => p.isActive) ?? null;
}
export function saveWorkoutProgram(program: WorkoutProgram): void {
  const all = getWorkoutPrograms();
  const idx = all.findIndex((p) => p.id === program.id);
  if (idx >= 0) all[idx] = program;
  else all.push(program);
  set(KEYS.WORKOUT_PROGRAMS, all);
}

// Food Cache
export function getCachedFoods(): CachedFoodItem[] {
  return get<CachedFoodItem[]>(KEYS.FOOD_CACHE, []);
}
export function cacheFoodItem(item: CachedFoodItem): void {
  const all = getCachedFoods();
  const idx = all.findIndex(
    (f) => f.name === item.name && f.brand === item.brand
  );
  if (idx >= 0) {
    all[idx] = { ...item, useCount: all[idx].useCount + 1, lastUsedDate: new Date().toISOString() };
  } else {
    all.push(item);
  }
  set(KEYS.FOOD_CACHE, all);
}

// Utility
export function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 9);
}
