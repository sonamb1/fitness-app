"use client";

import { useState } from "react";
import { UserProfileDraft, AssessmentMethod, Gender, inchesToCm, cmToInches } from "@/lib/types";
import { calculateNavyBodyFat } from "@/lib/navy-calculator";
import GlassCard from "@/components/ui/GlassCard";
import GlassButton from "@/components/ui/GlassButton";

interface Props {
  draft: UserProfileDraft;
  setDraft: React.Dispatch<React.SetStateAction<UserProfileDraft>>;
  onNext: () => void;
  onBack: () => void;
}

export default function BodyAnalysisStep({ draft, setDraft, onNext, onBack }: Props) {
  const [mode, setMode] = useState<"choose" | "navy">("choose");
  const metric = draft.useMetricUnits;

  // Default navy measurements
  const neckVal = draft.neckCm ?? 38;
  const waistVal = draft.waistCm ?? 85;
  const hipVal = draft.hipCm ?? 95;

  function displayMeasure(cm: number): number {
    return metric ? Math.round(cm * 10) / 10 : Math.round(cmToInches(cm) * 10) / 10;
  }

  function handleMeasure(field: "neckCm" | "waistCm" | "hipCm", displayVal: number) {
    const cm = metric ? displayVal : inchesToCm(displayVal);
    setDraft((d) => ({ ...d, [field]: cm }));
  }

  function calculateNavy() {
    const bf = calculateNavyBodyFat(
      draft.gender,
      draft.heightCm,
      draft.neckCm ?? 38,
      draft.waistCm ?? 85,
      draft.hipCm ?? 95
    );
    setDraft((d) => ({
      ...d,
      bodyFatPercent: bf,
      assessmentMethod: AssessmentMethod.Navy,
      physiqueType: bf < 15 ? "Athletic" : bf < 25 ? "Fit" : "Average",
    }));
  }

  if (mode === "choose") {
    return (
      <div className="space-y-6">
        <h2 className="text-2xl font-bold">Body Analysis</h2>
        <p className="text-white/65">Estimate your body fat percentage</p>

        <GlassCard
          onClick={() => {
            setDraft((d) => ({ ...d, neckCm: d.neckCm ?? 38, waistCm: d.waistCm ?? 85, hipCm: d.hipCm ?? 95 }));
            setMode("navy");
          }}
          className="cursor-pointer"
        >
          <h3 className="font-semibold mb-1">Navy Method</h3>
          <p className="text-sm text-white/65">Calculate using body measurements</p>
        </GlassCard>

        <GlassCard
          onClick={() => {
            setDraft((d) => ({ ...d, assessmentMethod: AssessmentMethod.Skip }));
            onNext();
          }}
          className="cursor-pointer"
        >
          <h3 className="font-semibold mb-1">Skip</h3>
          <p className="text-sm text-white/65">Continue without body analysis</p>
        </GlassCard>

        <GlassButton variant="secondary" onClick={onBack} className="w-full">Back</GlassButton>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Navy Method</h2>
      <p className="text-white/65">Enter your measurements ({metric ? "cm" : "inches"})</p>

      {[
        { label: "Neck", field: "neckCm" as const, val: neckVal, min: metric ? 25 : 10, max: metric ? 60 : 24 },
        { label: "Waist", field: "waistCm" as const, val: waistVal, min: metric ? 50 : 20, max: metric ? 150 : 60 },
        ...(draft.gender === Gender.Female
          ? [{ label: "Hip", field: "hipCm" as const, val: hipVal, min: metric ? 60 : 24, max: metric ? 160 : 63 }]
          : []),
      ].map(({ label, field, val, min, max }) => (
        <GlassCard key={field}>
          <label className="text-sm text-white/65 mb-2 block">{label}</label>
          <div className="flex items-center gap-4">
            <input
              type="range"
              min={min}
              max={max}
              step={0.5}
              value={displayMeasure(val)}
              onChange={(e) => handleMeasure(field, Number(e.target.value))}
              className="flex-1 accent-primary"
            />
            <span className="text-xl font-bold w-16 text-right">{displayMeasure(val)}</span>
          </div>
        </GlassCard>
      ))}

      {draft.bodyFatPercent != null && (
        <GlassCard className="text-center !bg-primary/10 !border-primary/30">
          <p className="text-sm text-white/65">Estimated Body Fat</p>
          <p className="text-3xl font-bold text-primary">{draft.bodyFatPercent.toFixed(1)}%</p>
          <p className="text-sm text-white/50">{draft.physiqueType}</p>
        </GlassCard>
      )}

      <div className="flex gap-3">
        <GlassButton variant="secondary" onClick={() => setMode("choose")} className="flex-1">Back</GlassButton>
        <GlassButton
          onClick={() => {
            calculateNavy();
            setTimeout(onNext, 100);
          }}
          className="flex-1"
        >
          {draft.bodyFatPercent ? "Continue" : "Calculate"}
        </GlassButton>
      </div>
    </div>
  );
}
