"use client";

import { useState } from "react";
import { MealEntry } from "@/lib/types";
import GlassInput from "@/components/ui/GlassInput";
import GlassButton from "@/components/ui/GlassButton";
import GlassCard from "@/components/ui/GlassCard";
import { X } from "lucide-react";

interface Props {
  onAdd: (entry: Omit<MealEntry, "id">) => void;
  onClose: () => void;
}

export default function ManualEntry({ onAdd, onClose }: Props) {
  const [name, setName] = useState("");
  const [calories, setCalories] = useState("");
  const [protein, setProtein] = useState("");
  const [carbs, setCarbs] = useState("");
  const [fat, setFat] = useState("");

  function handleAdd() {
    if (!name.trim() || !calories) return;
    onAdd({
      name: name.trim(),
      calories: Number(calories),
      protein: Number(protein) || 0,
      carbs: Number(carbs) || 0,
      fat: Number(fat) || 0,
      servingSize: "1 serving",
      servingCount: 1,
    });
    onClose();
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/80 flex items-end sm:items-center justify-center">
      <div className="glass-card w-full max-w-lg p-6 m-4 space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="text-lg font-bold">Manual Entry</h3>
          <button onClick={onClose}><X className="w-5 h-5" /></button>
        </div>

        <GlassInput value={name} onChange={setName} placeholder="Food name" />

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-xs text-white/50 mb-1 block">Calories *</label>
            <input type="number" value={calories} onChange={(e) => setCalories(e.target.value)} className="glass-input" placeholder="0" />
          </div>
          <div>
            <label className="text-xs text-macro-protein mb-1 block">Protein (g)</label>
            <input type="number" value={protein} onChange={(e) => setProtein(e.target.value)} className="glass-input" placeholder="0" />
          </div>
          <div>
            <label className="text-xs text-macro-carbs mb-1 block">Carbs (g)</label>
            <input type="number" value={carbs} onChange={(e) => setCarbs(e.target.value)} className="glass-input" placeholder="0" />
          </div>
          <div>
            <label className="text-xs text-macro-fat mb-1 block">Fat (g)</label>
            <input type="number" value={fat} onChange={(e) => setFat(e.target.value)} className="glass-input" placeholder="0" />
          </div>
        </div>

        <GlassButton onClick={handleAdd} disabled={!name.trim() || !calories} className="w-full">
          Add Entry
        </GlassButton>
      </div>
    </div>
  );
}
