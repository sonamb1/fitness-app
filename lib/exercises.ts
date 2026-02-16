import { Exercise, MuscleGroup } from "./types";

export const DEFAULT_EXERCISES: Exercise[] = [
  // Chest
  { name: "Bench Press", muscleGroup: MuscleGroup.Chest, type: "primary_compound" },
  { name: "Incline Dumbbell Press", muscleGroup: MuscleGroup.Chest, type: "secondary_compound" },
  { name: "Cable Flyes", muscleGroup: MuscleGroup.Chest, type: "isolation" },
  // Upper Back
  { name: "Barbell Row", muscleGroup: MuscleGroup.UpperBack, type: "primary_compound" },
  { name: "Seated Cable Row", muscleGroup: MuscleGroup.UpperBack, type: "secondary_compound" },
  { name: "Face Pulls", muscleGroup: MuscleGroup.UpperBack, type: "isolation" },
  // Lats
  { name: "Pull-ups", muscleGroup: MuscleGroup.Lats, type: "primary_compound" },
  { name: "Lat Pulldown", muscleGroup: MuscleGroup.Lats, type: "secondary_compound" },
  { name: "Straight Arm Pulldown", muscleGroup: MuscleGroup.Lats, type: "isolation" },
  // Shoulders
  { name: "Overhead Press", muscleGroup: MuscleGroup.Shoulders, type: "primary_compound" },
  { name: "Dumbbell Shoulder Press", muscleGroup: MuscleGroup.Shoulders, type: "secondary_compound" },
  { name: "Lateral Raises", muscleGroup: MuscleGroup.Shoulders, type: "isolation" },
  // Biceps
  { name: "Barbell Curl", muscleGroup: MuscleGroup.Biceps, type: "primary_compound" },
  { name: "Dumbbell Curl", muscleGroup: MuscleGroup.Biceps, type: "secondary_compound" },
  { name: "Concentration Curl", muscleGroup: MuscleGroup.Biceps, type: "isolation" },
  // Triceps
  { name: "Close Grip Bench Press", muscleGroup: MuscleGroup.Triceps, type: "primary_compound" },
  { name: "Dips", muscleGroup: MuscleGroup.Triceps, type: "secondary_compound" },
  { name: "Tricep Pushdown", muscleGroup: MuscleGroup.Triceps, type: "isolation" },
  // Quads
  { name: "Squat", muscleGroup: MuscleGroup.Quads, type: "primary_compound" },
  { name: "Leg Press", muscleGroup: MuscleGroup.Quads, type: "secondary_compound" },
  { name: "Leg Extension", muscleGroup: MuscleGroup.Quads, type: "isolation" },
  // Hamstrings
  { name: "Romanian Deadlift", muscleGroup: MuscleGroup.Hamstrings, type: "primary_compound" },
  { name: "Lying Leg Curl", muscleGroup: MuscleGroup.Hamstrings, type: "secondary_compound" },
  { name: "Seated Leg Curl", muscleGroup: MuscleGroup.Hamstrings, type: "isolation" },
  // Glutes
  { name: "Hip Thrust", muscleGroup: MuscleGroup.Glutes, type: "primary_compound" },
  { name: "Bulgarian Split Squat", muscleGroup: MuscleGroup.Glutes, type: "secondary_compound" },
  { name: "Cable Kickback", muscleGroup: MuscleGroup.Glutes, type: "isolation" },
  // Calves
  { name: "Standing Calf Raise", muscleGroup: MuscleGroup.Calves, type: "primary_compound" },
  { name: "Seated Calf Raise", muscleGroup: MuscleGroup.Calves, type: "secondary_compound" },
  { name: "Single Leg Calf Raise", muscleGroup: MuscleGroup.Calves, type: "isolation" },
  // Core
  { name: "Cable Crunch", muscleGroup: MuscleGroup.Core, type: "primary_compound" },
  { name: "Hanging Leg Raise", muscleGroup: MuscleGroup.Core, type: "secondary_compound" },
  { name: "Plank", muscleGroup: MuscleGroup.Core, type: "isolation" },
];

export function getExercisesForMuscle(muscle: MuscleGroup): Exercise[] {
  return DEFAULT_EXERCISES.filter((e) => e.muscleGroup === muscle);
}

export function getExerciseByType(muscle: MuscleGroup, type: Exercise["type"]): Exercise | undefined {
  return DEFAULT_EXERCISES.find((e) => e.muscleGroup === muscle && e.type === type);
}
