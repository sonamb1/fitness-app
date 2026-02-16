"use client";

import { UserProfileDraft } from "@/lib/types";
import GlassInput from "@/components/ui/GlassInput";
import GlassButton from "@/components/ui/GlassButton";
import { User, Dumbbell } from "lucide-react";

interface Props {
  draft: UserProfileDraft;
  setDraft: React.Dispatch<React.SetStateAction<UserProfileDraft>>;
  onNext: () => void;
}

export default function WelcomeStep({ draft, setDraft, onNext }: Props) {
  return (
    <div className="flex flex-col items-center gap-8 pt-12">
      <div className="w-24 h-24 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center">
        <Dumbbell className="w-12 h-12 text-primary" />
      </div>

      <div className="text-center">
        <h1 className="text-3xl font-bold text-primary-95 mb-2">Welcome to FitApp</h1>
        <p className="text-secondary-65">Your personal fitness companion</p>
      </div>

      <div className="w-full max-w-sm">
        <GlassInput
          value={draft.name}
          onChange={(v) => setDraft((d) => ({ ...d, name: v }))}
          placeholder="What's your name?"
          icon={User}
          onKeyDown={(e) => e.key === "Enter" && draft.name.trim() && onNext()}
        />
      </div>

      <GlassButton onClick={onNext} disabled={!draft.name.trim()} className="w-full max-w-sm">
        Let&apos;s Go
      </GlassButton>
    </div>
  );
}
