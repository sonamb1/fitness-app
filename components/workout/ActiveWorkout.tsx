"use client";

import { useState, useEffect, useRef } from "react";
import { WorkoutSession, WorkoutExercise, ExerciseSet } from "@/lib/types";
import GlassCard from "@/components/ui/GlassCard";
import GlassButton from "@/components/ui/GlassButton";
import { X, Timer, Star, Check } from "lucide-react";

interface Props {
  session: WorkoutSession;
  onComplete: (updated: WorkoutSession) => void;
  onClose: () => void;
}

export default function ActiveWorkout({ session, onComplete, onClose }: Props) {
  const [exercises, setExercises] = useState<WorkoutExercise[]>(session.exercises);
  const [restTimer, setRestTimer] = useState<number | null>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (restTimer !== null && restTimer > 0) {
      timerRef.current = setTimeout(() => setRestTimer(restTimer - 1), 1000);
    }
    return () => { if (timerRef.current) clearTimeout(timerRef.current); };
  }, [restTimer]);

  function updateSet(exIdx: number, setIdx: number, updates: Partial<ExerciseSet>) {
    setExercises((prev) => {
      const copy = [...prev];
      const ex = { ...copy[exIdx] };
      const sets = [...ex.sets];
      sets[setIdx] = { ...sets[setIdx], ...updates };
      ex.sets = sets;
      copy[exIdx] = ex;
      return copy;
    });
  }

  function completeSet(exIdx: number, setIdx: number) {
    const set = exercises[exIdx].sets[setIdx];
    updateSet(exIdx, setIdx, {
      isCompleted: true,
      actualReps: set.actualReps ?? set.targetReps,
      actualWeight: set.actualWeight ?? set.targetWeight,
    });
    setRestTimer(90); // 90 second rest
  }

  function finishWorkout() {
    onComplete({
      ...session,
      exercises,
      isCompleted: true,
      date: new Date().toISOString().split("T")[0],
    });
  }

  const allCompleted = exercises.every((ex) => ex.sets.every((s) => s.isCompleted));

  return (
    <div className="fixed inset-0 z-50 bg-bg-start overflow-y-auto">
      <div className="max-w-lg mx-auto px-4 py-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold">{session.dayLabel}</h2>
          <button onClick={onClose}><X className="w-6 h-6" /></button>
        </div>

        {session.isDeload && (
          <div className="text-xs px-3 py-1 rounded-full bg-warning/20 text-warning inline-block">
            Deload Week
          </div>
        )}

        {/* Rest Timer */}
        {restTimer !== null && restTimer > 0 && (
          <GlassCard className="text-center !bg-primary/10 !border-primary/30">
            <div className="flex items-center justify-center gap-2">
              <Timer className="w-5 h-5 text-primary" />
              <span className="text-2xl font-bold text-primary">
                {Math.floor(restTimer / 60)}:{(restTimer % 60).toString().padStart(2, "0")}
              </span>
            </div>
            <p className="text-xs text-white/50 mt-1">Rest Timer</p>
            <button
              onClick={() => setRestTimer(null)}
              className="text-xs text-white/40 mt-1 underline"
            >
              Skip
            </button>
          </GlassCard>
        )}

        {/* Exercises */}
        {exercises.map((ex, exIdx) => (
          <GlassCard key={ex.id}>
            <div className="flex items-center gap-2 mb-3">
              <h3 className="font-semibold">{ex.name}</h3>
              {ex.isWeakPointExercise && (
                <Star className="w-4 h-4 text-warning fill-warning" />
              )}
            </div>
            <div className="space-y-2">
              <div className="grid grid-cols-[2rem_1fr_1fr_2.5rem] gap-2 text-xs text-white/40 px-1">
                <span>Set</span>
                <span>Weight</span>
                <span>Reps</span>
                <span></span>
              </div>
              {ex.sets.map((set, setIdx) => (
                <div
                  key={setIdx}
                  className={`grid grid-cols-[2rem_1fr_1fr_2.5rem] gap-2 items-center px-1 py-1 rounded-lg ${
                    set.isCompleted ? "bg-secondary/10" : ""
                  }`}
                >
                  <span className="text-sm text-white/50">{set.setNumber}</span>
                  <input
                    type="number"
                    value={set.actualWeight ?? set.targetWeight}
                    onChange={(e) => updateSet(exIdx, setIdx, { actualWeight: Number(e.target.value) })}
                    className="glass-input !py-1.5 text-sm"
                    disabled={set.isCompleted}
                  />
                  <input
                    type="number"
                    value={set.actualReps ?? set.targetReps}
                    onChange={(e) => updateSet(exIdx, setIdx, { actualReps: Number(e.target.value) })}
                    className="glass-input !py-1.5 text-sm"
                    disabled={set.isCompleted}
                  />
                  <button
                    onClick={() => !set.isCompleted && completeSet(exIdx, setIdx)}
                    className={`p-1.5 rounded-lg ${
                      set.isCompleted
                        ? "bg-secondary/20 text-secondary"
                        : "bg-white/10 text-white/40 hover:bg-primary/20 hover:text-primary"
                    }`}
                    disabled={set.isCompleted}
                  >
                    <Check className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </GlassCard>
        ))}

        <GlassButton onClick={finishWorkout} disabled={!allCompleted} className="w-full">
          {allCompleted ? "Finish Workout" : "Complete all sets to finish"}
        </GlassButton>
      </div>
    </div>
  );
}
