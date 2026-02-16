"use client";

import { useState } from "react";
import { UserProfileDraft, MuscleGroup } from "@/lib/types";
import GlassCard from "@/components/ui/GlassCard";
import GlassButton from "@/components/ui/GlassButton";

const FRONT_MUSCLES = [
  MuscleGroup.Chest,
  MuscleGroup.Shoulders,
  MuscleGroup.Biceps,
  MuscleGroup.Quads,
  MuscleGroup.Core,
];
const BACK_MUSCLES = [
  MuscleGroup.UpperBack,
  MuscleGroup.Lats,
  MuscleGroup.Triceps,
  MuscleGroup.Hamstrings,
  MuscleGroup.Glutes,
  MuscleGroup.Calves,
];

function scoreColor(score: number): string {
  if (score <= 2) return "text-danger";
  if (score === 3) return "text-warning";
  return "text-secondary";
}

function scoreLabel(score: number): string {
  return ["", "Very Weak", "Weak", "Average", "Strong", "Very Strong"][score];
}

interface Props {
  draft: UserProfileDraft;
  setDraft: React.Dispatch<React.SetStateAction<UserProfileDraft>>;
  onNext: () => void;
  onBack: () => void;
}

export default function MuscleStep({ draft, setDraft, onNext, onBack }: Props) {
  const [view, setView] = useState<"front" | "back">("front");
  const muscles = view === "front" ? FRONT_MUSCLES : BACK_MUSCLES;

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Muscle Assessment</h2>
      <p className="text-white/65">Rate each muscle group (1-5)</p>

      {/* View toggle */}
      <div className="flex rounded-xl overflow-hidden border border-white/15">
        {(["front", "back"] as const).map((v) => (
          <button
            key={v}
            className={`flex-1 py-2.5 text-sm font-medium transition-colors ${
              view === v ? "bg-primary text-white" : "bg-white/5 text-white/65"
            }`}
            onClick={() => setView(v)}
          >
            {v === "front" ? "Front" : "Back"}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {muscles.map((mg) => {
          const score = draft.muscleScores[mg];
          return (
            <GlassCard key={mg}>
              <div className="flex items-center justify-between mb-2">
                <span className="font-medium capitalize">
                  {mg.replace(/([A-Z])/g, " $1").trim()}
                </span>
                <span className={`text-sm font-semibold ${scoreColor(score)}`}>
                  {scoreLabel(score)}
                </span>
              </div>
              <div className="flex gap-1.5">
                {[1, 2, 3, 4, 5].map((s) => (
                  <button
                    key={s}
                    className={`flex-1 py-1.5 rounded-lg text-sm font-bold transition-colors ${
                      score === s
                        ? s <= 2
                          ? "bg-danger text-white"
                          : s === 3
                            ? "bg-warning text-black"
                            : "bg-secondary text-black"
                        : "bg-white/10 text-white/50"
                    }`}
                    onClick={() =>
                      setDraft((d) => ({
                        ...d,
                        muscleScores: { ...d.muscleScores, [mg]: s },
                      }))
                    }
                  >
                    {s}
                  </button>
                ))}
              </div>
            </GlassCard>
          );
        })}
      </div>

      <div className="flex gap-3">
        <GlassButton variant="secondary" onClick={onBack} className="flex-1">Back</GlassButton>
        <GlassButton onClick={onNext} className="flex-1">Continue</GlassButton>
      </div>
    </div>
  );
}
