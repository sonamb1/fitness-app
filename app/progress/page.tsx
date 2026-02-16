"use client";

import { useEffect, useState } from "react";
import { getAllDailyMetrics, getBodyAssessments, getLatestMuscleAssessment } from "@/lib/store";
import { DailyMetrics, BodyAssessment, MuscleGroup, MuscleAssessment } from "@/lib/types";
import GlassCard from "@/components/ui/GlassCard";
import {
  LineChart, Line, BarChart, Bar, RadarChart, Radar, PolarGrid,
  PolarAngleAxis, PolarRadiusAxis, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer,
} from "recharts";

export default function ProgressPage() {
  const [metrics, setMetrics] = useState<DailyMetrics[]>([]);
  const [bodyAssessments, setBodyAssessments] = useState<BodyAssessment[]>([]);
  const [muscleAssessment, setMuscleAssessment] = useState<MuscleAssessment | null>(null);

  useEffect(() => {
    setMetrics(getAllDailyMetrics().sort((a, b) => a.date.localeCompare(b.date)));
    setBodyAssessments(getBodyAssessments());
    setMuscleAssessment(getLatestMuscleAssessment());
  }, []);

  const weightData = metrics
    .filter((m) => m.weight != null)
    .map((m) => ({ date: m.date.slice(5), weight: m.weight }));

  const calorieData = metrics.slice(-14).map((m) => ({
    date: m.date.slice(5),
    consumed: Math.round(m.caloriesConsumed),
    target: Math.round(m.adjustedCalories),
  }));

  const bodyFatData = bodyAssessments.map((a) => ({
    date: a.timestamp.slice(0, 10).slice(5),
    bf: a.bodyFatPercent,
  }));

  const radarData = muscleAssessment
    ? Object.values(MuscleGroup).map((mg) => ({
        muscle: mg.replace(/([A-Z])/g, " $1").trim(),
        score: muscleAssessment.scores[mg] ?? 3,
      }))
    : [];

  const tooltipStyle = {
    contentStyle: { background: "#1A1A2E", border: "1px solid rgba(255,255,255,0.15)", borderRadius: 12 },
    labelStyle: { color: "rgba(255,255,255,0.65)" },
  };

  return (
    <div className="px-4 py-6 space-y-4">
      <h1 className="text-2xl font-bold">Progress</h1>

      {/* Weight Chart */}
      <GlassCard>
        <h3 className="text-sm text-white/65 mb-3">Weight Trend</h3>
        {weightData.length > 1 ? (
          <ResponsiveContainer width="100%" height={180}>
            <LineChart data={weightData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="date" tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 10 }} />
              <YAxis tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 10 }} domain={["auto", "auto"]} />
              <Tooltip {...tooltipStyle} />
              <Line type="monotone" dataKey="weight" stroke="#6C63FF" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        ) : (
          <p className="text-white/30 text-sm py-8 text-center">Log weight daily to see trends</p>
        )}
      </GlassCard>

      {/* Body Fat Chart */}
      <GlassCard>
        <h3 className="text-sm text-white/65 mb-3">Body Fat %</h3>
        {bodyFatData.length > 0 ? (
          <ResponsiveContainer width="100%" height={180}>
            <LineChart data={bodyFatData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="date" tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 10 }} />
              <YAxis tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 10 }} />
              <Tooltip {...tooltipStyle} />
              <Line type="monotone" dataKey="bf" stroke="#00D4AA" strokeWidth={2} dot={{ fill: "#00D4AA" }} />
            </LineChart>
          </ResponsiveContainer>
        ) : (
          <p className="text-white/30 text-sm py-8 text-center">Complete a body analysis to track body fat</p>
        )}
      </GlassCard>

      {/* Calorie Chart */}
      <GlassCard>
        <h3 className="text-sm text-white/65 mb-3">Calories (Last 14 Days)</h3>
        {calorieData.length > 0 ? (
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={calorieData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="date" tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 10 }} />
              <YAxis tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 10 }} />
              <Tooltip {...tooltipStyle} />
              <Bar dataKey="consumed" fill="#6C63FF" radius={[4, 4, 0, 0]} />
              <Bar dataKey="target" fill="rgba(255,255,255,0.1)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <p className="text-white/30 text-sm py-8 text-center">Log meals to see calorie trends</p>
        )}
      </GlassCard>

      {/* Muscle Radar */}
      <GlassCard>
        <h3 className="text-sm text-white/65 mb-3">Muscle Balance</h3>
        {radarData.length > 0 ? (
          <ResponsiveContainer width="100%" height={280}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="rgba(255,255,255,0.1)" />
              <PolarAngleAxis dataKey="muscle" tick={{ fill: "rgba(255,255,255,0.5)", fontSize: 9 }} />
              <PolarRadiusAxis domain={[0, 5]} tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 9 }} />
              <Radar dataKey="score" stroke="#6C63FF" fill="#6C63FF" fillOpacity={0.3} />
            </RadarChart>
          </ResponsiveContainer>
        ) : (
          <p className="text-white/30 text-sm py-8 text-center">Complete muscle assessment to see balance</p>
        )}
      </GlassCard>
    </div>
  );
}
