// ===== ENUMS =====

export enum Gender {
  Male = "male",
  Female = "female",
  Other = "other",
}

export enum ActivityLevel {
  Sedentary = "sedentary",
  Light = "light",
  Moderate = "moderate",
  VeryActive = "veryActive",
  Athlete = "athlete",
}

export const ACTIVITY_LEVEL_META: Record<
  ActivityLevel,
  {
    multiplier: number;
    baselineSteps: number;
    displayName: string;
    description: string;
    stepRange: string;
  }
> = {
  [ActivityLevel.Sedentary]: {
    multiplier: 1.2,
    baselineSteps: 3000,
    displayName: "Sedentary",
    description: "Little to no exercise, desk job",
    stepRange: "< 4,000 steps/day",
  },
  [ActivityLevel.Light]: {
    multiplier: 1.375,
    baselineSteps: 5000,
    displayName: "Lightly Active",
    description: "Light exercise 1-3 days/week",
    stepRange: "4,000-6,000 steps/day",
  },
  [ActivityLevel.Moderate]: {
    multiplier: 1.55,
    baselineSteps: 7500,
    displayName: "Moderately Active",
    description: "Moderate exercise 3-5 days/week",
    stepRange: "6,000-9,000 steps/day",
  },
  [ActivityLevel.VeryActive]: {
    multiplier: 1.725,
    baselineSteps: 10000,
    displayName: "Very Active",
    description: "Hard exercise 6-7 days/week",
    stepRange: "9,000-12,000 steps/day",
  },
  [ActivityLevel.Athlete]: {
    multiplier: 1.9,
    baselineSteps: 12500,
    displayName: "Athlete",
    description: "Very hard exercise, physical job",
    stepRange: "12,000+ steps/day",
  },
};

export enum FitnessGoal {
  LoseFat = "loseFat",
  Maintain = "maintain",
  BuildMuscle = "buildMuscle",
  Recomp = "recomp",
}

export const FITNESS_GOAL_META: Record<
  FitnessGoal,
  {
    displayName: string;
    icon: string;
    description: string;
    hasRateSelector: boolean;
  }
> = {
  [FitnessGoal.LoseFat]: {
    displayName: "Lose Fat",
    icon: "flame",
    description: "Reduce body fat while preserving muscle",
    hasRateSelector: true,
  },
  [FitnessGoal.Maintain]: {
    displayName: "Maintain",
    icon: "scale",
    description: "Maintain current weight and composition",
    hasRateSelector: false,
  },
  [FitnessGoal.BuildMuscle]: {
    displayName: "Build Muscle",
    icon: "dumbbell",
    description: "Gain lean muscle mass",
    hasRateSelector: true,
  },
  [FitnessGoal.Recomp]: {
    displayName: "Body Recomposition",
    icon: "refresh-cw",
    description: "Lose fat and build muscle simultaneously",
    hasRateSelector: false,
  },
};

export enum RateOfChange {
  Slow = "slow",
  Moderate = "moderate",
  Aggressive = "aggressive",
}

export function calorieAdjustment(
  rate: RateOfChange,
  goal: FitnessGoal
): number {
  if (goal === FitnessGoal.Maintain) return 0;
  if (goal === FitnessGoal.Recomp) return -150;
  const map: Record<FitnessGoal, Record<RateOfChange, number>> = {
    [FitnessGoal.LoseFat]: { slow: -300, moderate: -500, aggressive: -750 },
    [FitnessGoal.BuildMuscle]: { slow: 200, moderate: 350, aggressive: 500 },
    [FitnessGoal.Maintain]: { slow: 0, moderate: 0, aggressive: 0 },
    [FitnessGoal.Recomp]: { slow: -150, moderate: -150, aggressive: -150 },
  };
  return map[goal][rate];
}

export enum ExperienceLevel {
  Beginner = "beginner",
  Intermediate = "intermediate",
  Advanced = "advanced",
}

export const EXPERIENCE_META: Record<
  ExperienceLevel,
  { description: string }
> = {
  [ExperienceLevel.Beginner]: { description: "< 1 year training" },
  [ExperienceLevel.Intermediate]: { description: "1-3 years training" },
  [ExperienceLevel.Advanced]: { description: "3+ years training" },
};

export enum MuscleGroup {
  Chest = "chest",
  UpperBack = "upperBack",
  Lats = "lats",
  Shoulders = "shoulders",
  Biceps = "biceps",
  Triceps = "triceps",
  Quads = "quads",
  Hamstrings = "hamstrings",
  Glutes = "glutes",
  Calves = "calves",
  Core = "core",
}

export const MRV_CAPS: Record<MuscleGroup, number> = {
  [MuscleGroup.Chest]: 22,
  [MuscleGroup.UpperBack]: 22,
  [MuscleGroup.Lats]: 20,
  [MuscleGroup.Shoulders]: 22,
  [MuscleGroup.Biceps]: 20,
  [MuscleGroup.Triceps]: 18,
  [MuscleGroup.Quads]: 22,
  [MuscleGroup.Hamstrings]: 20,
  [MuscleGroup.Glutes]: 20,
  [MuscleGroup.Calves]: 20,
  [MuscleGroup.Core]: 18,
};

export enum SplitType {
  PushPullLegs = "pushPullLegs",
  UpperLower = "upperLower",
  FullBody = "fullBody",
}

export const SPLIT_DAYS: Record<SplitType, number> = {
  [SplitType.PushPullLegs]: 6,
  [SplitType.UpperLower]: 4,
  [SplitType.FullBody]: 3,
};

export enum MealType {
  Breakfast = "breakfast",
  Lunch = "lunch",
  Dinner = "dinner",
  Snack = "snack",
}

export const MEAL_ICONS: Record<MealType, string> = {
  [MealType.Breakfast]: "sunrise",
  [MealType.Lunch]: "sun",
  [MealType.Dinner]: "moon",
  [MealType.Snack]: "apple",
};

export enum StepsSource {
  Manual = "manual",
}

export enum AssessmentMethod {
  Navy = "navy",
  Skip = "skip",
}

export type ExerciseType =
  | "primary_compound"
  | "secondary_compound"
  | "isolation";

// ===== INTERFACES =====

export interface UserProfile {
  name: string;
  gender: Gender;
  dateOfBirth: string; // ISO date string
  weightKg: number;
  heightCm: number;
  activityLevel: ActivityLevel;
  goal: FitnessGoal;
  rateOfChange: RateOfChange;
  experienceLevel: ExperienceLevel;
  useMetricUnits: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface BodyAssessment {
  id: string;
  timestamp: string;
  method: AssessmentMethod;
  bodyFatPercent: number;
  physiqueType: string;
  muscleImbalanceNotes: string;
  neckCm?: number;
  waistCm?: number;
  hipCm?: number;
}

export interface MuscleAssessment {
  id: string;
  timestamp: string;
  scores: Record<MuscleGroup, number>;
}

export interface DailyMetrics {
  date: string; // YYYY-MM-DD
  steps: number;
  stepsSource: StepsSource;
  caloriesConsumed: number;
  protein: number;
  carbs: number;
  fat: number;
  hydrationMl: number;
  weight?: number;
  baselineCalories: number;
  adjustedCalories: number;
  adjustmentDelta: number;
}

export interface MealEntry {
  id: string;
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  servingSize: string;
  servingCount: number;
  barcode?: string;
}

export interface NutritionLog {
  id: string;
  date: string; // YYYY-MM-DD
  mealType: MealType;
  entries: MealEntry[];
}

export interface ExerciseSet {
  setNumber: number;
  targetReps: number;
  targetWeight: number;
  actualReps?: number;
  actualWeight?: number;
  isCompleted: boolean;
  rpe?: number;
}

export interface WorkoutExercise {
  id: string;
  name: string;
  muscleGroup: MuscleGroup;
  orderIndex: number;
  isWeakPointExercise: boolean;
  sets: ExerciseSet[];
}

export interface WorkoutSession {
  id: string;
  date?: string;
  dayLabel: string;
  weekNumber: number;
  isDeload: boolean;
  isCompleted: boolean;
  exercises: WorkoutExercise[];
}

export interface WorkoutProgram {
  id: string;
  name: string;
  splitType: SplitType;
  startDate: string;
  endDate: string;
  weekCount: number; // always 4
  currentWeek: number;
  isActive: boolean;
  weakPointMuscles: string[];
  bonusSetsPerMuscle: number;
  sessions: WorkoutSession[];
}

export interface Exercise {
  name: string;
  muscleGroup: MuscleGroup;
  type: ExerciseType;
}

export interface OnboardingProgress {
  currentStep: number;
  completedSteps: number[];
  isComplete: boolean;
}

export interface CachedFoodItem {
  barcode?: string;
  name: string;
  brand: string;
  caloriesPer100g: number;
  proteinPer100g: number;
  carbsPer100g: number;
  fatPer100g: number;
  servingSize: string;
  servingSizeGrams: number;
  lastUsedDate: string;
  useCount: number;
}

export interface UserProfileDraft {
  name: string;
  gender: Gender;
  dateOfBirth: string;
  weightKg: number;
  heightCm: number;
  activityLevel: ActivityLevel;
  goal: FitnessGoal;
  rateOfChange: RateOfChange;
  experienceLevel: ExperienceLevel;
  useMetricUnits: boolean;
  bodyFatPercent?: number;
  physiqueType: string;
  assessmentMethod?: AssessmentMethod;
  neckCm?: number;
  waistCm?: number;
  hipCm?: number;
  muscleScores: Record<MuscleGroup, number>;
}

export function createDefaultDraft(): UserProfileDraft {
  const twentyFiveYearsAgo = new Date();
  twentyFiveYearsAgo.setFullYear(twentyFiveYearsAgo.getFullYear() - 25);

  return {
    name: "",
    gender: Gender.Male,
    dateOfBirth: twentyFiveYearsAgo.toISOString().split("T")[0],
    weightKg: 70,
    heightCm: 170,
    activityLevel: ActivityLevel.Moderate,
    goal: FitnessGoal.Maintain,
    rateOfChange: RateOfChange.Moderate,
    experienceLevel: ExperienceLevel.Beginner,
    useMetricUnits: false,
    physiqueType: "",
    muscleScores: Object.values(MuscleGroup).reduce(
      (acc, mg) => ({ ...acc, [mg]: 3 }),
      {} as Record<MuscleGroup, number>
    ),
  };
}

// ===== UTILITY =====

export function kgToLbs(kg: number): number {
  return kg * 2.20462;
}
export function lbsToKg(lbs: number): number {
  return lbs / 2.20462;
}
export function cmToInches(cm: number): number {
  return cm / 2.54;
}
export function inchesToCm(inches: number): number {
  return inches * 2.54;
}
export function feetInchesToCm(feet: number, inches: number): number {
  return (feet * 12 + inches) * 2.54;
}
export function cmToFeetInches(cm: number): { feet: number; inches: number } {
  const totalInches = cm / 2.54;
  return { feet: Math.floor(totalInches / 12), inches: Math.round(totalInches % 12) };
}
export function mlToOz(ml: number): number {
  return ml / 29.5735;
}
export function ozToMl(oz: number): number {
  return oz * 29.5735;
}

export function getAge(dateOfBirth: string): number {
  const today = new Date();
  const birth = new Date(dateOfBirth);
  let age = today.getFullYear() - birth.getFullYear();
  const m = today.getMonth() - birth.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) age--;
  return age;
}

export function formatDate(date: Date): string {
  return date.toISOString().split("T")[0];
}

export function shortFormatted(dateStr: string): string {
  const d = new Date(dateStr + "T00:00:00");
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

export function weekdayName(dateStr: string): string {
  const d = new Date(dateStr + "T00:00:00");
  return d.toLocaleDateString("en-US", { weekday: "short" });
}
