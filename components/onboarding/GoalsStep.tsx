"use client";

import { UserProfileDraft, FitnessGoal, FITNESS_GOAL_META, RateOfChange, ExperienceLevel, EXPERIENCE_META } from "@/lib/types";
import GlassCard from "@/components/ui/GlassCard";
import GlassButton from "@/components/ui/GlassButton";
import { Flame, Scale, Dumbbell, RefreshCw, Check } from "lucide-react";

const goalIcons: Record<FitnessGoal, React.ReactNode> = {
  [FitnessGoal.LoseFat]: <Flame className="w-5 h-5" />,
  [FitnessGoal.Maintain]: <Scale className="w-5 h-5" />,
  [FitnessGoal.BuildMuscle]: <Dumbbell className="w-5 h-5" />,
  [FitnessGoal.Recomp]: <RefreshCw className="w-5 h-5" />,
};

interface Props {
  draft: UserProfileDraft;
  setDraft: React.Dispatch<React.SetStateAction<UserProfileDraft>>;
  onNext: () => void;
  onBack: () => void;
}

export default function GoalsStep({ draft, setDraft, onNext, onBack }: Props) {
  const goalMeta = FITNESS_GOAL_META[draft.goal];

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Goals & Experience</h2>

      {/* Goal selection */}
      <div>
        <label className="text-sm text-white/65 mb-2 block">What&apos;s your goal?</label>
        <div className="grid grid-cols-2 gap-2">
          {Object.values(FitnessGoal).map((g) => {
            const meta = FITNESS_GOAL_META[g];
            const selected = draft.goal === g;
            return (
              <GlassCard
                key={g}
                onClick={() => setDraft((d) => ({ ...d, goal: g }))}
                className={`text-center ${selected ? "!border-primary/60 !bg-primary/15" : ""}`}
              >
                <div className="flex flex-col items-center gap-1.5">
                  <span className={selected ? "text-primary" : "text-white/65"}>
                    {goalIcons[g]}
                  </span>
                  <span className="text-sm font-semibold">{meta.displayName}</span>
                </div>
              </GlassCard>
            );
          })}
        </div>
      </div>

      {/* Rate of change (conditional) */}
      {goalMeta.hasRateSelector && (
        <div>
          <label className="text-sm text-white/65 mb-2 block">
            {draft.goal === FitnessGoal.LoseFat ? "How fast do you want to lose?" : "How fast do you want to gain?"}
          </label>
          <div className="flex gap-2">
            {Object.values(RateOfChange).map((r) => {
              const selected = draft.rateOfChange === r;
              return (
                <button
                  key={r}
                  className={`flex-1 py-2.5 rounded-xl text-sm font-medium border transition-colors ${
                    selected
                      ? "bg-primary/30 border-primary/60 text-white"
                      : "bg-white/5 border-white/15 text-white/65"
                  }`}
                  onClick={() => setDraft((d) => ({ ...d, rateOfChange: r }))}
                >
                  {r.charAt(0).toUpperCase() + r.slice(1)}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Experience level */}
      <div>
        <label className="text-sm text-white/65 mb-2 block">Training experience</label>
        <div className="space-y-2">
          {Object.values(ExperienceLevel).map((exp) => {
            const selected = draft.experienceLevel === exp;
            return (
              <GlassCard
                key={exp}
                onClick={() => setDraft((d) => ({ ...d, experienceLevel: exp }))}
                className={selected ? "!border-primary/60 !bg-primary/15" : ""}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <span className="font-semibold capitalize">{exp}</span>
                    <span className="text-sm text-white/50 ml-2">{EXPERIENCE_META[exp].description}</span>
                  </div>
                  {selected && <Check className="w-4 h-4 text-primary" />}
                </div>
              </GlassCard>
            );
          })}
        </div>
      </div>

      <div className="flex gap-3">
        <GlassButton variant="secondary" onClick={onBack} className="flex-1">Back</GlassButton>
        <GlassButton onClick={onNext} className="flex-1">Continue</GlassButton>
      </div>
    </div>
  );
}
