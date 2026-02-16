"use client";

import { UserProfileDraft, ActivityLevel, ACTIVITY_LEVEL_META } from "@/lib/types";
import GlassCard from "@/components/ui/GlassCard";
import GlassButton from "@/components/ui/GlassButton";
import { Check } from "lucide-react";

interface Props {
  draft: UserProfileDraft;
  setDraft: React.Dispatch<React.SetStateAction<UserProfileDraft>>;
  onNext: () => void;
  onBack: () => void;
}

export default function ActivityStep({ draft, setDraft, onNext, onBack }: Props) {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Activity Level</h2>
      <p className="text-white/65">How active are you on a typical day?</p>

      <div className="space-y-3">
        {Object.values(ActivityLevel).map((level) => {
          const meta = ACTIVITY_LEVEL_META[level];
          const selected = draft.activityLevel === level;
          return (
            <GlassCard
              key={level}
              onClick={() => setDraft((d) => ({ ...d, activityLevel: level }))}
              className={selected ? "!border-primary/60 !bg-primary/15" : ""}
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold">{meta.displayName}</span>
                    {selected && <Check className="w-4 h-4 text-primary" />}
                  </div>
                  <p className="text-sm text-white/65 mt-0.5">{meta.description}</p>
                  <span className="inline-block mt-1.5 text-xs px-2 py-0.5 rounded-full bg-white/10 text-white/50">
                    {meta.stepRange}
                  </span>
                </div>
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
