export type ProfessionSlug =
  | "alchemy"
  | "blacksmithing"
  | "cooking"
  | "enchanting"
  | "engineering"
  | "first-aid"
  | "jewelcrafting"
  | "leatherworking"
  | "tailoring";

export type MaterialSourceType = "npc" | "farming";

export interface MaterialSource {
  type: MaterialSourceType;
  name: string;
  url?: string;
}

export interface Material {
  id: string;
  name: string;
  quantity: number;
  source: MaterialSource;
}

export interface Recipe {
  id: string;
  name: string;
  craftCount: number;
  materials: Material[];
  vendorUrl?: string;
}

export interface RecipeRange {
  id: string;
  skillStart: number;
  skillEnd: number;
  recipes: Recipe[];
}

export interface ProfessionMeta {
  slug: ProfessionSlug;
  name: string;
  icon: string;
  color: string;
}

export interface ProfessionData {
  meta: ProfessionMeta;
  ranges: RecipeRange[];
}

export interface ProfessionProgress {
  skillLevel: number;
  completedRecipes: Record<string, boolean>;
}

export type AllProgress = Partial<Record<ProfessionSlug, ProfessionProgress>>;
