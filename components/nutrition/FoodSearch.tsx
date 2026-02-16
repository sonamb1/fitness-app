"use client";

import { useState, useEffect, useCallback } from "react";
import { searchFoods, FoodSearchResult, foodResultToEntry } from "@/lib/nutrition-service";
import { MealEntry } from "@/lib/types";
import GlassInput from "@/components/ui/GlassInput";
import GlassButton from "@/components/ui/GlassButton";
import GlassCard from "@/components/ui/GlassCard";
import { Search, X } from "lucide-react";

interface Props {
  onAdd: (entry: Omit<MealEntry, "id">) => void;
  onClose: () => void;
}

export default function FoodSearch({ onAdd, onClose }: Props) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<FoodSearchResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [selected, setSelected] = useState<FoodSearchResult | null>(null);
  const [servings, setServings] = useState(1);

  const doSearch = useCallback(async () => {
    if (!query.trim()) return;
    setLoading(true);
    const res = await searchFoods(query);
    setResults(res);
    setLoading(false);
  }, [query]);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (query.length >= 3) doSearch();
    }, 500);
    return () => clearTimeout(timer);
  }, [query, doSearch]);

  if (selected) {
    const entry = foodResultToEntry(selected, servings);
    return (
      <div className="fixed inset-0 z-50 bg-black/80 flex items-end sm:items-center justify-center">
        <div className="glass-card w-full max-w-lg p-6 m-4 space-y-4 max-h-[80vh] overflow-y-auto">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-bold">{selected.name}</h3>
            <button onClick={() => setSelected(null)}><X className="w-5 h-5" /></button>
          </div>
          <p className="text-sm text-white/50">{selected.brand} - {selected.servingSize}</p>
          <div>
            <label className="text-sm text-white/65 mb-1 block">Servings</label>
            <input
              type="number"
              min={0.5}
              step={0.5}
              value={servings}
              onChange={(e) => setServings(Math.max(0.5, Number(e.target.value)))}
              className="glass-input w-32"
            />
          </div>
          <div className="grid grid-cols-4 gap-2 text-center text-sm">
            <div><p className="text-white/50">Cal</p><p className="font-bold">{entry.calories}</p></div>
            <div><p className="text-macro-protein">Protein</p><p className="font-bold">{entry.protein}g</p></div>
            <div><p className="text-macro-carbs">Carbs</p><p className="font-bold">{entry.carbs}g</p></div>
            <div><p className="text-macro-fat">Fat</p><p className="font-bold">{entry.fat}g</p></div>
          </div>
          <GlassButton
            onClick={() => { onAdd(entry); onClose(); }}
            className="w-full"
          >
            Add to Meal
          </GlassButton>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/80 flex items-end sm:items-center justify-center">
      <div className="glass-card w-full max-w-lg p-6 m-4 space-y-4 max-h-[80vh] overflow-y-auto">
        <div className="flex justify-between items-center">
          <h3 className="text-lg font-bold">Search Food</h3>
          <button onClick={onClose}><X className="w-5 h-5" /></button>
        </div>

        <GlassInput
          value={query}
          onChange={setQuery}
          placeholder="Search foods..."
          icon={Search}
          onKeyDown={(e) => e.key === "Enter" && doSearch()}
        />

        {loading && <p className="text-center text-white/50">Searching...</p>}

        <div className="space-y-2 max-h-64 overflow-y-auto">
          {results.map((r, i) => (
            <GlassCard key={i} onClick={() => setSelected(r)} className="!p-3">
              <p className="font-medium text-sm">{r.name}</p>
              <p className="text-xs text-white/50">{r.brand} - {Math.round(r.caloriesPer100g)} kcal/100g</p>
            </GlassCard>
          ))}
          {!loading && query.length >= 3 && results.length === 0 && (
            <p className="text-center text-white/40 text-sm py-4">No results found</p>
          )}
        </div>
      </div>
    </div>
  );
}
