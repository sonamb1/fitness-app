"use client";

import { useEffect, useState } from "react";
import {
  getProfile,
  getActiveProgram,
  saveWorkoutProgram,
  getLatestMuscleAssessment,
} from "@/lib/store";
import { generateProgram, getWeakPoints } from "@/lib/periodization-engine";
import { WorkoutProgram, WorkoutSession, MuscleGroup } from "@/lib/types";
import GlassCard from "@/components/ui/GlassCard";
import GlassButton from "@/components/ui/GlassButton";
import ActiveWorkout from "@/components/workout/ActiveWorkout";
import { Star, CheckCircle, Dumbbell, Calendar } from "lucide-react";

export default function WorkoutPage() {
  const [program, setProgram] = useState<WorkoutProgram | null>(null);
  const [activeSession, setActiveSession] = useState<WorkoutSession | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const p = getActiveProgram();
    setProgram(p);
    setLoaded(true);
  }, []);

  function handleGenerate() {
    const profile = getProfile();
    if (!profile) return;

    const muscleAssessment = getLatestMuscleAssessment();
    const scores = muscleAssessment?.scores ??
      Object.values(MuscleGroup).reduce(
        (acc, mg) => ({ ...acc, [mg]: 3 }),
        {} as Record<MuscleGroup, number>
      );
    const weakPoints = getWeakPoints(scores);

    // Deactivate old programs
    const old = getActiveProgram();
    if (old) {
      saveWorkoutProgram({ ...old, isActive: false });
    }

    const prog = generateProgram(profile.experienceLevel, weakPoints);
    saveWorkoutProgram(prog);
    setProgram(prog);
  }

  function handleSessionComplete(updated: WorkoutSession) {
    if (!program) return;
    const newSessions = program.sessions.map((s) =>
      s.id === updated.id ? updated : s
    );
    const newProgram = { ...program, sessions: newSessions };
    saveWorkoutProgram(newProgram);
    setProgram(newProgram);
    setActiveSession(null);
  }

  if (!loaded) return <div className="min-h-screen" />;

  if (activeSession) {
    return (
      <ActiveWorkout
        session={activeSession}
        onComplete={handleSessionComplete}
        onClose={() => setActiveSession(null)}
      />
    );
  }

  return (
    <div className="px-4 py-6 space-y-4">
      <h1 className="text-2xl font-bold">Workout</h1>

      {!program ? (
        <div className="text-center py-12 space-y-4">
          <Dumbbell className="w-16 h-16 mx-auto text-white/20" />
          <p className="text-white/50">No active program</p>
          <GlassButton onClick={handleGenerate}>Generate Program</GlassButton>
        </div>
      ) : (
        <>
          {/* Program card */}
          <GlassCard>
            <div className="flex items-center justify-between mb-2">
              <h2 className="font-bold">{program.name}</h2>
              <span className="text-xs px-2 py-0.5 rounded-full bg-secondary/20 text-secondary">
                Active
              </span>
            </div>
            <div className="flex gap-4 text-sm text-white/50">
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" />
                Week {program.currentWeek}/4
              </span>
              {program.weakPointMuscles.length > 0 && (
                <span className="flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 text-warning" />
                  {program.weakPointMuscles.length} weak points
                </span>
              )}
            </div>
          </GlassCard>

          {/* Sessions grouped by week */}
          {[1, 2, 3, 4].map((week) => {
            const weekSessions = program.sessions.filter((s) => s.weekNumber === week);
            if (weekSessions.length === 0) return null;
            return (
              <div key={week}>
                <h3 className="text-sm text-white/50 mb-2">
                  Week {week} {week === 4 ? "(Deload)" : ""}
                </h3>
                <div className="space-y-2">
                  {weekSessions.map((session) => (
                    <GlassCard
                      key={session.id}
                      onClick={() => !session.isCompleted && setActiveSession(session)}
                      className={session.isCompleted ? "opacity-60" : ""}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          {session.isCompleted ? (
                            <CheckCircle className="w-5 h-5 text-secondary" />
                          ) : (
                            <Dumbbell className="w-5 h-5 text-white/40" />
                          )}
                          <div>
                            <p className="font-medium">{session.dayLabel}</p>
                            <p className="text-xs text-white/40">
                              {session.exercises.length} exercises
                              {session.exercises.some((e) => e.isWeakPointExercise) && (
                                <Star className="inline w-3 h-3 ml-1 text-warning fill-warning" />
                              )}
                            </p>
                          </div>
                        </div>
                        {!session.isCompleted && (
                          <span className="text-xs text-primary">Start</span>
                        )}
                      </div>
                    </GlassCard>
                  ))}
                </div>
              </div>
            );
          })}

          <GlassButton variant="secondary" onClick={handleGenerate} className="w-full">
            Generate New Program
          </GlassButton>
        </>
      )}
    </div>
  );
}
