"use client";

import { NutritionLog, MealType, MEAL_ICONS } from "@/lib/types";
import GlassCard from "@/components/ui/GlassCard";
import { Plus, Trash2, Sunrise, Sun, Moon, Apple } from "lucide-react";

const mealIcons: Record<MealType, React.ReactNode> = {
  [MealType.Breakfast]: <Sunrise className="w-4 h-4 text-warning" />,
  [MealType.Lunch]: <Sun className="w-4 h-4 text-yellow-400" />,
  [MealType.Dinner]: <Moon className="w-4 h-4 text-blue-400" />,
  [MealType.Snack]: <Apple className="w-4 h-4 text-secondary" />,
};

interface Props {
  mealType: MealType;
  log: NutritionLog | undefined;
  onAddFood: () => void;
  onDeleteEntry: (entryId: string) => void;
}

export default function MealSection({ mealType, log, onAddFood, onDeleteEntry }: Props) {
  const entries = log?.entries ?? [];
  const totalCal = entries.reduce((s, e) => s + e.calories * e.servingCount, 0);

  return (
    <GlassCard>
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          {mealIcons[mealType]}
          <span className="font-semibold capitalize">{mealType}</span>
          {totalCal > 0 && (
            <span className="text-xs text-white/40">{Math.round(totalCal)} kcal</span>
          )}
        </div>
        <button
          onClick={onAddFood}
          className="p-1.5 rounded-lg bg-primary/20 text-primary hover:bg-primary/30 transition-colors"
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>

      {entries.length === 0 ? (
        <p className="text-sm text-white/30 py-2">No entries yet</p>
      ) : (
        <div className="space-y-1.5">
          {entries.map((entry) => (
            <div key={entry.id} className="flex items-center justify-between py-1.5 border-t border-white/5">
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{entry.name}</p>
                <p className="text-xs text-white/40">
                  {Math.round(entry.calories * entry.servingCount)} kcal
                  {entry.servingCount !== 1 && ` (${entry.servingCount}x)`}
                </p>
              </div>
              <div className="flex items-center gap-3 text-xs text-white/50">
                <span className="text-macro-protein">{Math.round(entry.protein * entry.servingCount)}p</span>
                <span className="text-macro-carbs">{Math.round(entry.carbs * entry.servingCount)}c</span>
                <span className="text-macro-fat">{Math.round(entry.fat * entry.servingCount)}f</span>
                <button onClick={() => onDeleteEntry(entry.id)} className="text-white/30 hover:text-danger">
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </GlassCard>
  );
}
