import {
  Gender,
  ActivityLevel,
  FitnessGoal,
  RateOfChange,
  ACTIVITY_LEVEL_META,
  calorieAdjustment,
  getAge,
  UserProfile,
  DailyMetrics,
} from "./types";

export function calculateBMR(
  gender: Gender,
  weightKg: number,
  heightCm: number,
  age: number
): number {
  const base = 10 * weightKg + 6.25 * heightCm - 5 * age;
  return gender === Gender.Female ? base - 161 : base + 5;
}

export function calculateTDEE(bmr: number, activityLevel: ActivityLevel): number {
  return bmr * ACTIVITY_LEVEL_META[activityLevel].multiplier;
}

export function calculateBaseline(
  profile: UserProfile
): { bmr: number; tdee: number; baseline: number } {
  const age = getAge(profile.dateOfBirth);
  const bmr = calculateBMR(profile.gender, profile.weightKg, profile.heightCm, age);
  const tdee = calculateTDEE(bmr, profile.activityLevel);
  const adjustment = calorieAdjustment(profile.rateOfChange, profile.goal);
  return { bmr, tdee, baseline: Math.round(tdee + adjustment) };
}

export function calculateStepAdjustment(
  recentMetrics: DailyMetrics[],
  activityLevel: ActivityLevel
): number {
  if (recentMetrics.length === 0) return 0;

  const avgSteps =
    recentMetrics.reduce((sum, m) => sum + m.steps, 0) / recentMetrics.length;

  const baselineSteps = ACTIVITY_LEVEL_META[activityLevel].baselineSteps;
  const stepDelta = avgSteps - baselineSteps;
  const rawAdjustment = stepDelta * 0.04;

  if (Math.abs(rawAdjustment) < 50) return 0;

  return Math.round(Math.min(300, Math.max(-300, rawAdjustment)));
}

export function calculateAdjustedCalories(
  baseline: number,
  bmr: number,
  stepAdjustment: number
): number {
  return Math.max(Math.round(baseline + stepAdjustment), Math.round(bmr));
}

export interface MacroSplit {
  protein: number;
  carbs: number;
  fat: number;
}

export function recommendedMacros(
  totalCalories: number,
  weightKg: number,
  goal: FitnessGoal
): MacroSplit {
  const proteinPerKg: Record<FitnessGoal, number> = {
    [FitnessGoal.LoseFat]: 2.2,
    [FitnessGoal.Maintain]: 1.8,
    [FitnessGoal.BuildMuscle]: 2.0,
    [FitnessGoal.Recomp]: 2.2,
  };

  const protein = Math.round(weightKg * proteinPerKg[goal]);
  const proteinCals = protein * 4;

  const fatPercent = goal === FitnessGoal.LoseFat ? 0.25 : 0.3;
  const fatCals = totalCalories * fatPercent;
  const fat = Math.round(fatCals / 9);

  const carbsCals = Math.max(totalCalories - proteinCals - fatCals, 0);
  const carbs = Math.round(carbsCals / 4);

  return { protein, carbs, fat };
}

export function getFullCalorieData(profile: UserProfile, recentMetrics: DailyMetrics[]) {
  const { bmr, tdee, baseline } = calculateBaseline(profile);
  const stepAdj = calculateStepAdjustment(recentMetrics, profile.activityLevel);
  const adjusted = calculateAdjustedCalories(baseline, bmr, stepAdj);
  const macros = recommendedMacros(adjusted, profile.weightKg, profile.goal);
  return { bmr, tdee, baseline, stepAdjustment: stepAdj, adjustedCalories: adjusted, macros };
}
