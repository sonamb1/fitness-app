"use client";

import GlassCard from "@/components/ui/GlassCard";
import GlassButton from "@/components/ui/GlassButton";
import { Activity, Footprints } from "lucide-react";

interface Props {
  onBack: () => void;
  onFinish: () => void;
}

export default function TrackerStep({ onBack, onFinish }: Props) {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Tracker Setup</h2>
      <p className="text-white/65">
        In the web version, steps are entered manually. Health trackers are not available.
      </p>

      <GlassCard className="opacity-50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-red-500/20 flex items-center justify-center">
            <Activity className="w-5 h-5 text-red-400" />
          </div>
          <div className="flex-1">
            <p className="font-semibold">Apple Health</p>
            <p className="text-sm text-white/50">Not available on web</p>
          </div>
        </div>
      </GlassCard>

      <GlassCard>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-secondary/20 flex items-center justify-center">
            <Footprints className="w-5 h-5 text-secondary" />
          </div>
          <div className="flex-1">
            <p className="font-semibold">Manual Step Entry</p>
            <p className="text-sm text-white/50">Log your daily steps on the dashboard</p>
          </div>
        </div>
      </GlassCard>

      <div className="flex gap-3 pt-4">
        <GlassButton variant="secondary" onClick={onBack} className="flex-1">Back</GlassButton>
        <GlassButton onClick={onFinish} className="flex-1">Get Started</GlassButton>
      </div>
    </div>
  );
}
