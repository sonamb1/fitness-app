"use client";

import { useEffect, useState, useCallback } from "react";
import {
  getNutritionLogs,
  saveNutritionLog,
  generateId,
} from "@/lib/store";
import {
  NutritionLog,
  MealType,
  MealEntry,
  formatDate,
  shortFormatted,
} from "@/lib/types";
import MealSection from "@/components/nutrition/MealSection";
import FoodSearch from "@/components/nutrition/FoodSearch";
import ManualEntry from "@/components/nutrition/ManualEntry";
import GlassButton from "@/components/ui/GlassButton";

export default function NutritionPage() {
  const [selectedDate, setSelectedDate] = useState(formatDate(new Date()));
  const [logs, setLogs] = useState<NutritionLog[]>([]);
  const [showSearch, setShowSearch] = useState(false);
  const [showManual, setShowManual] = useState(false);
  const [activeMeal, setActiveMeal] = useState<MealType>(MealType.Breakfast);

  const loadLogs = useCallback(() => {
    setLogs(getNutritionLogs(selectedDate));
  }, [selectedDate]);

  useEffect(() => { loadLogs(); }, [loadLogs]);

  // Date strip
  const dates: string[] = [];
  for (let i = 3; i >= -3; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    dates.push(formatDate(d));
  }

  function getLogForMeal(meal: MealType): NutritionLog | undefined {
    return logs.find((l) => l.mealType === meal);
  }

  function addEntry(entry: Omit<MealEntry, "id">) {
    let log = getLogForMeal(activeMeal);
    const newEntry: MealEntry = { ...entry, id: generateId() };

    if (log) {
      log = { ...log, entries: [...log.entries, newEntry] };
    } else {
      log = {
        id: generateId(),
        date: selectedDate,
        mealType: activeMeal,
        entries: [newEntry],
      };
    }
    saveNutritionLog(log);
    loadLogs();
  }

  function deleteEntry(mealType: MealType, entryId: string) {
    const log = getLogForMeal(mealType);
    if (!log) return;
    const updated = { ...log, entries: log.entries.filter((e) => e.id !== entryId) };
    saveNutritionLog(updated);
    loadLogs();
  }

  return (
    <div className="px-4 py-6 space-y-4">
      <h1 className="text-2xl font-bold">Nutrition</h1>

      {/* Date strip */}
      <div className="flex gap-1.5 overflow-x-auto pb-1 -mx-4 px-4">
        {dates.map((d) => {
          const isToday = d === formatDate(new Date());
          const isSelected = d === selectedDate;
          return (
            <button
              key={d}
              onClick={() => setSelectedDate(d)}
              className={`flex-shrink-0 px-3 py-2 rounded-xl text-center transition-colors ${
                isSelected
                  ? "bg-primary text-white"
                  : "bg-white/5 text-white/50"
              }`}
            >
              <p className="text-[10px]">{isToday ? "Today" : shortFormatted(d)}</p>
            </button>
          );
        })}
      </div>

      {/* Meal sections */}
      {Object.values(MealType).map((meal) => (
        <MealSection
          key={meal}
          mealType={meal}
          log={getLogForMeal(meal)}
          onAddFood={() => {
            setActiveMeal(meal);
            setShowSearch(true);
          }}
          onDeleteEntry={(id) => deleteEntry(meal, id)}
        />
      ))}

      {/* Quick add manual */}
      <GlassButton
        variant="secondary"
        onClick={() => {
          setActiveMeal(MealType.Snack);
          setShowManual(true);
        }}
        className="w-full"
      >
        Quick Manual Entry
      </GlassButton>

      {showSearch && (
        <FoodSearch
          onAdd={addEntry}
          onClose={() => setShowSearch(false)}
        />
      )}
      {showManual && (
        <ManualEntry
          onAdd={addEntry}
          onClose={() => setShowManual(false)}
        />
      )}
    </div>
  );
}
