import { CachedFoodItem } from "./types";

export interface FoodSearchResult {
  name: string;
  brand: string;
  caloriesPer100g: number;
  proteinPer100g: number;
  carbsPer100g: number;
  fatPer100g: number;
  servingSize: string;
  servingSizeGrams: number;
  barcode?: string;
}

export async function searchFoods(query: string): Promise<FoodSearchResult[]> {
  if (!query.trim()) return [];

  try {
    const res = await fetch(
      `https://world.openfoodfacts.org/cgi/search.pl?search_terms=${encodeURIComponent(query)}&json=1&page_size=20&fields=product_name,brands,nutriments,serving_size,serving_quantity,code`
    );
    const data = await res.json();

    if (!data.products) return [];

    return data.products
      .filter((p: Record<string, unknown>) => p.product_name && p.nutriments)
      .map((p: Record<string, unknown>) => {
        const n = p.nutriments as Record<string, number>;
        return {
          name: p.product_name as string,
          brand: (p.brands as string) || "Unknown",
          caloriesPer100g: n["energy-kcal_100g"] || 0,
          proteinPer100g: n["proteins_100g"] || 0,
          carbsPer100g: n["carbohydrates_100g"] || 0,
          fatPer100g: n["fat_100g"] || 0,
          servingSize: (p.serving_size as string) || "100g",
          servingSizeGrams: (p.serving_quantity as number) || 100,
          barcode: p.code as string | undefined,
        };
      });
  } catch {
    return [];
  }
}

export function foodResultToEntry(
  result: FoodSearchResult,
  servingCount: number = 1
) {
  const factor = (result.servingSizeGrams / 100) * servingCount;
  return {
    name: result.name,
    calories: Math.round(result.caloriesPer100g * factor),
    protein: Math.round(result.proteinPer100g * factor * 10) / 10,
    carbs: Math.round(result.carbsPer100g * factor * 10) / 10,
    fat: Math.round(result.fatPer100g * factor * 10) / 10,
    servingSize: result.servingSize,
    servingCount,
    barcode: result.barcode,
  };
}

export function cachedFoodToResult(item: CachedFoodItem): FoodSearchResult {
  return {
    name: item.name,
    brand: item.brand,
    caloriesPer100g: item.caloriesPer100g,
    proteinPer100g: item.proteinPer100g,
    carbsPer100g: item.carbsPer100g,
    fatPer100g: item.fatPer100g,
    servingSize: item.servingSize,
    servingSizeGrams: item.servingSizeGrams,
    barcode: item.barcode,
  };
}
