"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  getProfile,
  getDailyMetrics,
  saveDailyMetrics,
  getRecentDailyMetrics,
  getNutritionLogs,
} from "@/lib/store";
import { getFullCalorieData } from "@/lib/calorie-engine";
import {
  UserProfile,
  DailyMetrics,
  formatDate,
  shortFormatted,
  weekdayName,
  kgToLbs,
  StepsSource,
} from "@/lib/types";
import GlassCard from "@/components/ui/GlassCard";
import ProgressRing from "@/components/ui/ProgressRing";
import { Droplets, Footprints, Flame } from "lucide-react";

export default function DashboardPage() {
  const router = useRouter();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [today, setToday] = useState<DailyMetrics | null>(null);
  const [calorieData, setCalorieData] = useState<ReturnType<typeof getFullCalorieData> | null>(null);
  const [weekDots, setWeekDots] = useState<{ date: string; hasLog: boolean }[]>([]);

  const todayStr = formatDate(new Date());

  useEffect(() => {
    const p = getProfile();
    if (!p) { router.replace("/"); return; }
    setProfile(p);

    const recent = getRecentDailyMetrics(7);
    const data = getFullCalorieData(p, recent);
    setCalorieData(data);

    let dm = getDailyMetrics(todayStr);
    if (!dm) {
      dm = {
        date: todayStr,
        steps: 0,
        stepsSource: StepsSource.Manual,
        caloriesConsumed: 0,
        protein: 0, carbs: 0, fat: 0,
        hydrationMl: 0,
        weight: undefined,
        baselineCalories: data.baseline,
        adjustedCalories: data.adjustedCalories,
        adjustmentDelta: data.stepAdjustment,
      };
      saveDailyMetrics(dm);
    }
    setToday(dm);

    // Weekly dots
    const dots: { date: string; hasLog: boolean }[] = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const ds = formatDate(d);
      const logs = getNutritionLogs(ds);
      dots.push({ date: ds, hasLog: logs.length > 0 });
    }
    setWeekDots(dots);
  }, [router, todayStr]);

  function updateToday(partial: Partial<DailyMetrics>) {
    if (!today) return;
    const updated = { ...today, ...partial };
    saveDailyMetrics(updated);
    setToday(updated);
  }

  // Recalculate consumed from nutrition logs
  useEffect(() => {
    if (!today) return;
    const logs = getNutritionLogs(todayStr);
    let cal = 0, pro = 0, carb = 0, fat = 0;
    for (const log of logs) {
      for (const e of log.entries) {
        cal += e.calories * e.servingCount;
        pro += e.protein * e.servingCount;
        carb += e.carbs * e.servingCount;
        fat += e.fat * e.servingCount;
      }
    }
    if (cal !== today.caloriesConsumed || pro !== today.protein) {
      updateToday({ caloriesConsumed: Math.round(cal), protein: Math.round(pro), carbs: Math.round(carb), fat: Math.round(fat) });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [todayStr]);

  if (!profile || !today || !calorieData) return <div className="min-h-screen" />;

  const calProgress = today.caloriesConsumed / calorieData.adjustedCalories;
  const remaining = calorieData.adjustedCalories - today.caloriesConsumed;

  return (
    <div className="px-4 py-6 space-y-4">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold">Hi, {profile.name}</h1>
        <p className="text-white/50 text-sm">{shortFormatted(todayStr)}</p>
      </div>

      {/* Calorie Ring */}
      <GlassCard className="flex flex-col items-center py-6">
        <ProgressRing
          progress={calProgress}
          size={160}
          strokeWidth={10}
          color={calProgress > 1 ? "#FF6B6B" : "#6C63FF"}
          label={`${remaining}`}
          sublabel="kcal remaining"
        />
        <div className="flex gap-6 mt-4 text-center">
          <div>
            <p className="text-xl font-bold">{Math.round(today.caloriesConsumed)}</p>
            <p className="text-xs text-white/50">Consumed</p>
          </div>
          <div>
            <p className="text-xl font-bold">{calorieData.adjustedCalories}</p>
            <p className="text-xs text-white/50">Target</p>
          </div>
        </div>
      </GlassCard>

      {/* Macros */}
      <div className="grid grid-cols-3 gap-2">
        {[
          { label: "Protein", value: today.protein, target: calorieData.macros.protein, color: "#FF6B9D" },
          { label: "Carbs", value: today.carbs, target: calorieData.macros.carbs, color: "#4ECDC4" },
          { label: "Fat", value: today.fat, target: calorieData.macros.fat, color: "#FFE66D" },
        ].map((m) => (
          <GlassCard key={m.label} className="text-center py-3">
            <ProgressRing
              progress={m.value / m.target}
              size={56}
              strokeWidth={4}
              color={m.color}
              label={`${Math.round(m.value)}`}
            />
            <p className="text-xs text-white/50 mt-1">{m.label}</p>
            <p className="text-xs text-white/30">{Math.round(m.value)}/ {m.target}g</p>
          </GlassCard>
        ))}
      </div>

      {/* Steps */}
      <GlassCard>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Footprints className="w-5 h-5 text-secondary" />
            <div>
              <p className="font-semibold">{today.steps.toLocaleString()} steps</p>
              {calorieData.stepAdjustment !== 0 && (
                <p className="text-xs text-white/50">
                  {calorieData.stepAdjustment > 0 ? "+" : ""}{calorieData.stepAdjustment} kcal adj
                </p>
              )}
            </div>
          </div>
          <input
            type="number"
            value={today.steps || ""}
            onChange={(e) => updateToday({ steps: parseInt(e.target.value) || 0 })}
            placeholder="0"
            className="glass-input w-24 text-right"
          />
        </div>
      </GlassCard>

      {/* Hydration */}
      <GlassCard>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Droplets className="w-5 h-5 text-blue-400" />
            <div>
              <p className="font-semibold">
                {profile.useMetricUnits
                  ? `${today.hydrationMl} ml`
                  : `${Math.round(today.hydrationMl / 29.5735)} oz`}
              </p>
              <p className="text-xs text-white/50">Water intake</p>
            </div>
          </div>
          <div className="flex gap-1">
            {[250, 500].map((amt) => (
              <button
                key={amt}
                onClick={() => updateToday({ hydrationMl: today.hydrationMl + amt })}
                className="px-3 py-1.5 text-xs rounded-lg bg-blue-500/20 text-blue-400 border border-blue-400/20"
              >
                +{profile.useMetricUnits ? `${amt}ml` : `${Math.round(amt / 29.5735)}oz`}
              </button>
            ))}
          </div>
        </div>
      </GlassCard>

      {/* Weekly Streak Dots */}
      <GlassCard>
        <p className="text-sm text-white/65 mb-2">This Week</p>
        <div className="flex justify-between">
          {weekDots.map((dot) => (
            <div key={dot.date} className="flex flex-col items-center gap-1">
              <div
                className={`w-3 h-3 rounded-full ${
                  dot.hasLog ? "bg-secondary" : "bg-white/15"
                }`}
              />
              <span className="text-[10px] text-white/40">{weekdayName(dot.date)}</span>
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  );
}
