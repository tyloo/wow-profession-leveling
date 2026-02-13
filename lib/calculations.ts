import type { Material, RecipeRange } from "./types";

export function getRemainingCraftsInRange(
  range: RecipeRange,
  currentSkill: number,
): { recipe: RecipeRange["recipes"][number]; remainingCrafts: number }[] {
  if (currentSkill >= range.skillEnd) return [];
  if (currentSkill < range.skillStart) {
    return range.recipes.map((recipe) => ({
      recipe,
      remainingCrafts: recipe.craftCount,
    }));
  }

  const totalCrafts = range.recipes.reduce((sum, r) => sum + r.craftCount, 0);
  if (totalCrafts === 0) return [];

  const rangeSpan = range.skillEnd - range.skillStart;
  const progressInRange = currentSkill - range.skillStart;
  const progressRatio = progressInRange / rangeSpan;

  let craftsCompleted = Math.floor(totalCrafts * progressRatio);

  return range.recipes.map((recipe) => {
    const skip = Math.min(craftsCompleted, recipe.craftCount);
    craftsCompleted -= skip;
    const remaining = recipe.craftCount - skip;
    return { recipe, remainingCrafts: remaining };
  });
}

export function getMaterialsForRange(
  range: RecipeRange,
  currentSkill: number,
): Material[] {
  const remaining = getRemainingCraftsInRange(range, currentSkill);
  const materialMap = new Map<string, Material>();

  for (const { recipe, remainingCrafts } of remaining) {
    if (remainingCrafts <= 0) continue;
    for (const mat of recipe.materials) {
      const key = mat.name;
      const existing = materialMap.get(key);
      if (existing) {
        existing.quantity += mat.quantity * remainingCrafts;
      } else {
        materialMap.set(key, {
          ...mat,
          quantity: mat.quantity * remainingCrafts,
        });
      }
    }
  }

  return Array.from(materialMap.values());
}

export function getFullShoppingList(
  ranges: RecipeRange[],
  currentSkill: number,
): Material[] {
  const materialMap = new Map<string, Material>();

  for (const range of ranges) {
    if (currentSkill >= range.skillEnd) continue;

    const materials = getMaterialsForRange(range, currentSkill);
    for (const mat of materials) {
      const key = mat.name;
      const existing = materialMap.get(key);
      if (existing) {
        existing.quantity += mat.quantity;
      } else {
        materialMap.set(key, { ...mat });
      }
    }
  }

  return Array.from(materialMap.values());
}

export function getActiveRange(
  ranges: RecipeRange[],
  currentSkill: number,
): RecipeRange | undefined {
  return ranges.find(
    (r) => currentSkill >= r.skillStart && currentSkill < r.skillEnd,
  );
}

export function getOverallProgress(
  ranges: RecipeRange[],
  completedRecipes: Record<string, boolean>,
): { completed: number; total: number; percentage: number } {
  let total = 0;
  let completed = 0;

  for (const range of ranges) {
    for (const recipe of range.recipes) {
      total += recipe.craftCount;
      if (completedRecipes[recipe.id]) {
        completed += recipe.craftCount;
      }
    }
  }

  return {
    completed,
    total,
    percentage: total > 0 ? Math.round((completed / total) * 100) : 0,
  };
}

export function getRangeProgress(
  range: RecipeRange,
  completedRecipes: Record<string, boolean>,
): { completed: number; total: number } {
  const total = range.recipes.length;
  const completed = range.recipes.filter((r) => completedRecipes[r.id]).length;
  return { completed, total };
}
