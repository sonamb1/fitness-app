"use client";

import { UserProfileDraft, Gender, kgToLbs, lbsToKg, cmToFeetInches, feetInchesToCm } from "@/lib/types";
import GlassCard from "@/components/ui/GlassCard";
import GlassButton from "@/components/ui/GlassButton";

interface Props {
  draft: UserProfileDraft;
  setDraft: React.Dispatch<React.SetStateAction<UserProfileDraft>>;
  onNext: () => void;
  onBack: () => void;
}

export default function BodyStatsStep({ draft, setDraft, onNext, onBack }: Props) {
  const metric = draft.useMetricUnits;
  const { feet, inches } = cmToFeetInches(draft.heightCm);
  const displayWeight = metric ? draft.weightKg : Math.round(kgToLbs(draft.weightKg));

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Body Stats</h2>

      {/* Unit toggle */}
      <div className="flex rounded-xl overflow-hidden border border-white/15">
        {[false, true].map((isMetric) => (
          <button
            key={String(isMetric)}
            className={`flex-1 py-2.5 text-sm font-medium transition-colors ${
              draft.useMetricUnits === isMetric ? "bg-primary text-white" : "bg-white/5 text-white/65"
            }`}
            onClick={() => setDraft((d) => ({ ...d, useMetricUnits: isMetric }))}
          >
            {isMetric ? "Metric" : "Imperial"}
          </button>
        ))}
      </div>

      {/* Gender */}
      <div>
        <label className="text-sm text-white/65 mb-2 block">Gender</label>
        <div className="flex gap-2">
          {Object.values(Gender).map((g) => (
            <button
              key={g}
              className={`flex-1 py-2.5 rounded-xl text-sm font-medium border transition-colors ${
                draft.gender === g
                  ? "bg-primary/30 border-primary/60 text-white"
                  : "bg-white/5 border-white/15 text-white/65"
              }`}
              onClick={() => setDraft((d) => ({ ...d, gender: g }))}
            >
              {g.charAt(0).toUpperCase() + g.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Weight */}
      <GlassCard>
        <label className="text-sm text-white/65 mb-2 block">
          Weight ({metric ? "kg" : "lbs"})
        </label>
        <div className="flex items-center gap-4">
          <input
            type="range"
            min={metric ? 30 : 66}
            max={metric ? 200 : 440}
            value={displayWeight}
            onChange={(e) => {
              const v = Number(e.target.value);
              setDraft((d) => ({ ...d, weightKg: metric ? v : lbsToKg(v) }));
            }}
            className="flex-1 accent-primary"
          />
          <span className="text-xl font-bold w-16 text-right">{displayWeight}</span>
        </div>
      </GlassCard>

      {/* Height */}
      <GlassCard>
        <label className="text-sm text-white/65 mb-2 block">
          Height {metric ? "(cm)" : "(ft/in)"}
        </label>
        {metric ? (
          <div className="flex items-center gap-4">
            <input
              type="range"
              min={120}
              max={220}
              value={Math.round(draft.heightCm)}
              onChange={(e) => setDraft((d) => ({ ...d, heightCm: Number(e.target.value) }))}
              className="flex-1 accent-primary"
            />
            <span className="text-xl font-bold w-16 text-right">{Math.round(draft.heightCm)}</span>
          </div>
        ) : (
          <div className="flex gap-4">
            <div className="flex-1">
              <label className="text-xs text-white/40 mb-1 block">Feet</label>
              <select
                value={feet}
                onChange={(e) =>
                  setDraft((d) => ({ ...d, heightCm: feetInchesToCm(Number(e.target.value), inches) }))
                }
                className="glass-input"
              >
                {[4, 5, 6, 7].map((f) => (
                  <option key={f} value={f} className="bg-gray-900">{f}&apos;</option>
                ))}
              </select>
            </div>
            <div className="flex-1">
              <label className="text-xs text-white/40 mb-1 block">Inches</label>
              <select
                value={inches}
                onChange={(e) =>
                  setDraft((d) => ({ ...d, heightCm: feetInchesToCm(feet, Number(e.target.value)) }))
                }
                className="glass-input"
              >
                {Array.from({ length: 12 }, (_, i) => (
                  <option key={i} value={i} className="bg-gray-900">{i}&quot;</option>
                ))}
              </select>
            </div>
          </div>
        )}
      </GlassCard>

      {/* Date of Birth */}
      <GlassCard>
        <label className="text-sm text-white/65 mb-2 block">Date of Birth</label>
        <input
          type="date"
          value={draft.dateOfBirth}
          onChange={(e) => setDraft((d) => ({ ...d, dateOfBirth: e.target.value }))}
          className="glass-input [color-scheme:dark]"
        />
      </GlassCard>

      <div className="flex gap-3">
        <GlassButton variant="secondary" onClick={onBack} className="flex-1">
          Back
        </GlassButton>
        <GlassButton onClick={onNext} className="flex-1">
          Continue
        </GlassButton>
      </div>
    </div>
  );
}
