"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  getProfile,
  saveProfile,
  deleteProfile,
} from "@/lib/store";
import {
  UserProfile,
  Gender,
  ActivityLevel,
  ACTIVITY_LEVEL_META,
  FitnessGoal,
  FITNESS_GOAL_META,
  kgToLbs,
  lbsToKg,
  cmToFeetInches,
  getAge,
} from "@/lib/types";
import GlassCard from "@/components/ui/GlassCard";
import GlassButton from "@/components/ui/GlassButton";
import { calculateBaseline } from "@/lib/calorie-engine";
import { User, Ruler, Weight, Target, Flame, Trash2 } from "lucide-react";

export default function ProfilePage() {
  const router = useRouter();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  useEffect(() => {
    setProfile(getProfile());
  }, []);

  if (!profile) return <div className="min-h-screen" />;

  const age = getAge(profile.dateOfBirth);
  const { feet, inches } = cmToFeetInches(profile.heightCm);
  const { bmr, tdee, baseline } = calculateBaseline(profile);

  function toggleUnits() {
    if (!profile) return;
    const updated = { ...profile, useMetricUnits: !profile.useMetricUnits };
    saveProfile(updated);
    setProfile(updated);
  }

  function handleDelete() {
    deleteProfile();
    router.replace("/");
  }

  return (
    <div className="px-4 py-6 space-y-4">
      <h1 className="text-2xl font-bold">Profile</h1>

      {/* Name & basic info */}
      <GlassCard>
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center">
            <User className="w-7 h-7 text-primary" />
          </div>
          <div>
            <h2 className="text-xl font-bold">{profile.name}</h2>
            <p className="text-sm text-white/50">
              {age} years old, {profile.gender.charAt(0).toUpperCase() + profile.gender.slice(1)}
            </p>
          </div>
        </div>
      </GlassCard>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-2">
        <GlassCard className="text-center">
          <Weight className="w-5 h-5 text-white/40 mx-auto mb-1" />
          <p className="text-lg font-bold">
            {profile.useMetricUnits
              ? `${profile.weightKg} kg`
              : `${Math.round(kgToLbs(profile.weightKg))} lbs`}
          </p>
          <p className="text-xs text-white/40">Weight</p>
        </GlassCard>
        <GlassCard className="text-center">
          <Ruler className="w-5 h-5 text-white/40 mx-auto mb-1" />
          <p className="text-lg font-bold">
            {profile.useMetricUnits
              ? `${Math.round(profile.heightCm)} cm`
              : `${feet}'${inches}"`}
          </p>
          <p className="text-xs text-white/40">Height</p>
        </GlassCard>
      </div>

      {/* Activity & Goal */}
      <GlassCard>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-white/65">Activity</span>
            <span className="font-medium">{ACTIVITY_LEVEL_META[profile.activityLevel].displayName}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-white/65">Goal</span>
            <span className="font-medium">{FITNESS_GOAL_META[profile.goal].displayName}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-white/65">Experience</span>
            <span className="font-medium capitalize">{profile.experienceLevel}</span>
          </div>
        </div>
      </GlassCard>

      {/* Calorie summary */}
      <GlassCard>
        <h3 className="text-sm text-white/65 mb-3">Calorie Summary</h3>
        <div className="grid grid-cols-3 gap-2 text-center">
          <div>
            <p className="text-lg font-bold">{Math.round(bmr)}</p>
            <p className="text-xs text-white/40">BMR</p>
          </div>
          <div>
            <p className="text-lg font-bold">{Math.round(tdee)}</p>
            <p className="text-xs text-white/40">TDEE</p>
          </div>
          <div>
            <p className="text-lg font-bold text-primary">{baseline}</p>
            <p className="text-xs text-white/40">Target</p>
          </div>
        </div>
      </GlassCard>

      {/* Unit toggle */}
      <GlassButton variant="secondary" onClick={toggleUnits} className="w-full">
        Switch to {profile.useMetricUnits ? "Imperial" : "Metric"} Units
      </GlassButton>

      {/* Delete */}
      {!showDeleteConfirm ? (
        <GlassButton variant="danger" onClick={() => setShowDeleteConfirm(true)} className="w-full">
          <span className="flex items-center justify-center gap-2">
            <Trash2 className="w-4 h-4" /> Delete All Data
          </span>
        </GlassButton>
      ) : (
        <GlassCard className="!border-danger/30 !bg-danger/10 text-center space-y-3">
          <p className="font-semibold">Are you sure?</p>
          <p className="text-sm text-white/65">This will delete all your data permanently.</p>
          <div className="flex gap-2">
            <GlassButton variant="secondary" onClick={() => setShowDeleteConfirm(false)} className="flex-1">
              Cancel
            </GlassButton>
            <GlassButton variant="danger" onClick={handleDelete} className="flex-1">
              Delete
            </GlassButton>
          </div>
        </GlassCard>
      )}
    </div>
  );
}
