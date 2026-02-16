import {
  ExperienceLevel,
  MuscleGroup,
  SplitType,
  MRV_CAPS,
  WorkoutProgram,
  WorkoutSession,
  WorkoutExercise,
  ExerciseSet,
  ExerciseType,
} from "./types";
import { getExerciseByType } from "./exercises";
import { generateId } from "./store";

// Split selection by experience
export function selectSplit(experience: ExperienceLevel): SplitType {
  return experience === ExperienceLevel.Beginner
    ? SplitType.UpperLower
    : SplitType.PushPullLegs;
}

// Base volume (sets per muscle per week)
function baseVolume(experience: ExperienceLevel): number {
  switch (experience) {
    case ExperienceLevel.Beginner: return 12;
    case ExperienceLevel.Intermediate: return 16;
    case ExperienceLevel.Advanced: return 20;
  }
}

// Bonus sets per weak-point muscle
function bonusSets(experience: ExperienceLevel): number {
  switch (experience) {
    case ExperienceLevel.Beginner: return 2;
    case ExperienceLevel.Intermediate: return 3;
    case ExperienceLevel.Advanced: return 4;
  }
}

// Day templates
const PPL_DAYS: Record<string, MuscleGroup[]> = {
  "Push A": [MuscleGroup.Chest, MuscleGroup.Shoulders, MuscleGroup.Triceps],
  "Pull A": [MuscleGroup.UpperBack, MuscleGroup.Lats, MuscleGroup.Biceps],
  "Legs A": [MuscleGroup.Quads, MuscleGroup.Hamstrings, MuscleGroup.Glutes, MuscleGroup.Calves, MuscleGroup.Core],
  "Push B": [MuscleGroup.Chest, MuscleGroup.Shoulders, MuscleGroup.Triceps],
  "Pull B": [MuscleGroup.UpperBack, MuscleGroup.Lats, MuscleGroup.Biceps],
  "Legs B": [MuscleGroup.Quads, MuscleGroup.Hamstrings, MuscleGroup.Glutes, MuscleGroup.Calves, MuscleGroup.Core],
};

const UL_DAYS: Record<string, MuscleGroup[]> = {
  "Upper A": [MuscleGroup.Chest, MuscleGroup.UpperBack, MuscleGroup.Shoulders, MuscleGroup.Biceps, MuscleGroup.Triceps],
  "Lower A": [MuscleGroup.Quads, MuscleGroup.Hamstrings, MuscleGroup.Glutes, MuscleGroup.Calves, MuscleGroup.Core],
  "Upper B": [MuscleGroup.Chest, MuscleGroup.Lats, MuscleGroup.Shoulders, MuscleGroup.Biceps, MuscleGroup.Triceps],
  "Lower B": [MuscleGroup.Quads, MuscleGroup.Hamstrings, MuscleGroup.Glutes, MuscleGroup.Calves, MuscleGroup.Core],
};

const FB_DAYS: Record<string, MuscleGroup[]> = {
  "Full Body A": [MuscleGroup.Chest, MuscleGroup.UpperBack, MuscleGroup.Quads, MuscleGroup.Shoulders, MuscleGroup.Core],
  "Full Body B": [MuscleGroup.Lats, MuscleGroup.Hamstrings, MuscleGroup.Glutes, MuscleGroup.Biceps, MuscleGroup.Triceps],
  "Full Body C": [MuscleGroup.Chest, MuscleGroup.UpperBack, MuscleGroup.Quads, MuscleGroup.Shoulders, MuscleGroup.Calves, MuscleGroup.Core],
};

function getDayTemplates(split: SplitType): Record<string, MuscleGroup[]> {
  switch (split) {
    case SplitType.PushPullLegs: return PPL_DAYS;
    case SplitType.UpperLower: return UL_DAYS;
    case SplitType.FullBody: return FB_DAYS;
  }
}

function targetReps(type: ExerciseType, weekNumber: number): number {
  if (type === "primary_compound") return weekNumber <= 2 ? 8 : 6;
  if (type === "secondary_compound") return 10;
  return 12;
}

function setsPerMuscleInDay(
  totalWeeklySets: number,
  daysPerWeek: number,
  muscleAppearsPerWeek: number
): number {
  const perDay = Math.ceil(totalWeeklySets / muscleAppearsPerWeek);
  return Math.max(2, Math.min(perDay, 6));
}

export function generateProgram(
  experience: ExperienceLevel,
  weakPoints: MuscleGroup[],
  startDate: Date = new Date()
): WorkoutProgram {
  const split = selectSplit(experience);
  const templates = getDayTemplates(split);
  const dayLabels = Object.keys(templates);
  const base = baseVolume(experience);
  const bonus = bonusSets(experience);
  const weakSet = new Set(weakPoints);

  // Calculate weekly volume per muscle
  const weeklyVolume: Record<string, number> = {};
  for (const mg of Object.values(MuscleGroup)) {
    let vol = base;
    if (weakSet.has(mg)) vol += bonus;
    vol = Math.min(vol, MRV_CAPS[mg]);
    weeklyVolume[mg] = vol;
  }

  // Count how many days each muscle appears per week
  const muscleFreq: Record<string, number> = {};
  for (const mg of Object.values(MuscleGroup)) {
    muscleFreq[mg] = dayLabels.filter((d) => templates[d].includes(mg)).length;
  }

  const sessions: WorkoutSession[] = [];
  const endDate = new Date(startDate);
  endDate.setDate(endDate.getDate() + 27); // 4 weeks

  for (let week = 1; week <= 4; week++) {
    const isDeload = week === 4;

    for (const dayLabel of dayLabels) {
      const muscles = templates[dayLabel];
      const exercises: WorkoutExercise[] = [];
      let orderIndex = 0;

      for (const mg of muscles) {
        const freq = muscleFreq[mg] || 1;
        const setsPerDay = isDeload
          ? Math.ceil(setsPerMuscleInDay(weeklyVolume[mg], dayLabels.length, freq) * 0.6)
          : setsPerMuscleInDay(weeklyVolume[mg], dayLabels.length, freq);

        // Pick exercises: compound + isolation pattern
        const types: ExerciseType[] =
          setsPerDay >= 4
            ? ["primary_compound", "secondary_compound", "isolation"]
            : setsPerDay >= 3
              ? ["primary_compound", "isolation"]
              : ["primary_compound"];

        for (const exType of types) {
          const exDef = getExerciseByType(mg, exType);
          if (!exDef) continue;

          const numSets = Math.max(1, Math.ceil(setsPerDay / types.length));
          const sets: ExerciseSet[] = [];

          for (let s = 1; s <= numSets; s++) {
            const reps = targetReps(exType, week);
            const baseWeight = exType === "primary_compound" ? 60 : exType === "secondary_compound" ? 40 : 20;
            let weight = baseWeight;
            if (week === 2) weight *= 1.05;
            if (week === 3) weight *= 1.1;
            if (isDeload) weight = baseWeight * 0.7;

            sets.push({
              setNumber: s,
              targetReps: reps,
              targetWeight: Math.round(weight * 10) / 10,
              isCompleted: false,
            });
          }

          exercises.push({
            id: generateId(),
            name: exDef.name,
            muscleGroup: mg,
            orderIndex: orderIndex++,
            isWeakPointExercise: weakSet.has(mg),
            sets,
          });
        }
      }

      const sessionDate = new Date(startDate);
      sessionDate.setDate(
        sessionDate.getDate() + (week - 1) * 7 + dayLabels.indexOf(dayLabel)
      );

      sessions.push({
        id: generateId(),
        date: sessionDate.toISOString().split("T")[0],
        dayLabel,
        weekNumber: week,
        isDeload,
        isCompleted: false,
        exercises,
      });
    }
  }

  return {
    id: generateId(),
    name: `${split === SplitType.PushPullLegs ? "Push/Pull/Legs" : split === SplitType.UpperLower ? "Upper/Lower" : "Full Body"} - Week 1-4`,
    splitType: split,
    startDate: startDate.toISOString().split("T")[0],
    endDate: endDate.toISOString().split("T")[0],
    weekCount: 4,
    currentWeek: 1,
    isActive: true,
    weakPointMuscles: weakPoints.map((w) => w),
    bonusSetsPerMuscle: bonus,
    sessions,
  };
}

export function getWeakPoints(scores: Record<MuscleGroup, number>): MuscleGroup[] {
  const sorted = Object.entries(scores)
    .sort(([, a], [, b]) => a - b)
    .map(([mg]) => mg as MuscleGroup);
  return sorted.slice(0, 3);
}
