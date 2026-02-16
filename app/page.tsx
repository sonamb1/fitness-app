"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getOnboarding, saveOnboarding, saveProfile, saveMuscleAssessment, saveBodyAssessment, generateId } from "@/lib/store";
import { UserProfileDraft, createDefaultDraft, OnboardingProgress, MuscleGroup, AssessmentMethod } from "@/lib/types";
import WelcomeStep from "@/components/onboarding/WelcomeStep";
import BodyStatsStep from "@/components/onboarding/BodyStatsStep";
import ActivityStep from "@/components/onboarding/ActivityStep";
import GoalsStep from "@/components/onboarding/GoalsStep";
import BodyAnalysisStep from "@/components/onboarding/BodyAnalysisStep";
import MuscleStep from "@/components/onboarding/MuscleStep";
import TrackerStep from "@/components/onboarding/TrackerStep";

export default function HomePage() {
  const router = useRouter();
  const [loaded, setLoaded] = useState(false);
  const [step, setStep] = useState(0);
  const [draft, setDraft] = useState<UserProfileDraft>(createDefaultDraft());

  useEffect(() => {
    const ob = getOnboarding();
    if (ob.isComplete) {
      router.replace("/dashboard");
      return;
    }
    setStep(ob.currentStep);
    setLoaded(true);
  }, [router]);

  function goNext() {
    const next = step + 1;
    setStep(next);
    const ob: OnboardingProgress = {
      currentStep: next,
      completedSteps: Array.from(new Set([...getOnboarding().completedSteps, step])),
      isComplete: false,
    };
    saveOnboarding(ob);
  }

  function goBack() {
    if (step > 0) setStep(step - 1);
  }

  function finishOnboarding() {
    const now = new Date().toISOString();
    saveProfile({
      name: draft.name,
      gender: draft.gender,
      dateOfBirth: draft.dateOfBirth,
      weightKg: draft.weightKg,
      heightCm: draft.heightCm,
      activityLevel: draft.activityLevel,
      goal: draft.goal,
      rateOfChange: draft.rateOfChange,
      experienceLevel: draft.experienceLevel,
      useMetricUnits: draft.useMetricUnits,
      createdAt: now,
      updatedAt: now,
    });

    if (draft.bodyFatPercent && draft.assessmentMethod) {
      saveBodyAssessment({
        id: generateId(),
        timestamp: now,
        method: draft.assessmentMethod,
        bodyFatPercent: draft.bodyFatPercent,
        physiqueType: draft.physiqueType,
        muscleImbalanceNotes: "",
        neckCm: draft.neckCm,
        waistCm: draft.waistCm,
        hipCm: draft.hipCm,
      });
    }

    saveMuscleAssessment({
      id: generateId(),
      timestamp: now,
      scores: draft.muscleScores,
    });

    saveOnboarding({ currentStep: 7, completedSteps: [0, 1, 2, 3, 4, 5, 6], isComplete: true });
    router.replace("/dashboard");
  }

  if (!loaded) return <div className="min-h-screen" />;

  const steps = [
    <WelcomeStep key={0} draft={draft} setDraft={setDraft} onNext={goNext} />,
    <BodyStatsStep key={1} draft={draft} setDraft={setDraft} onNext={goNext} onBack={goBack} />,
    <ActivityStep key={2} draft={draft} setDraft={setDraft} onNext={goNext} onBack={goBack} />,
    <GoalsStep key={3} draft={draft} setDraft={setDraft} onNext={goNext} onBack={goBack} />,
    <BodyAnalysisStep key={4} draft={draft} setDraft={setDraft} onNext={goNext} onBack={goBack} />,
    <MuscleStep key={5} draft={draft} setDraft={setDraft} onNext={goNext} onBack={goBack} />,
    <TrackerStep key={6} onBack={goBack} onFinish={finishOnboarding} />,
  ];

  return (
    <div className="min-h-screen px-4 py-8">
      {/* Progress bar */}
      <div className="flex gap-1.5 mb-8">
        {Array.from({ length: 7 }).map((_, i) => (
          <div
            key={i}
            className={`h-1.5 flex-1 rounded-full transition-colors ${
              i <= step ? "bg-primary" : "bg-white/15"
            }`}
          />
        ))}
      </div>
      {steps[step]}
    </div>
  );
}
