import type { ProfessionData, ProfessionSlug } from "@/lib/types";

export async function loadProfessionData(
  slug: ProfessionSlug,
): Promise<ProfessionData> {
  switch (slug) {
    case "alchemy":
      return (await import("./alchemy")).alchemyData;
    case "blacksmithing":
      return (await import("./blacksmithing")).blacksmithingData;
    case "cooking":
      return (await import("./cooking")).cookingData;
    case "enchanting":
      return (await import("./enchanting")).enchantingData;
    case "engineering":
      return (await import("./engineering")).engineeringData;
    case "first-aid":
      return (await import("./first-aid")).firstAidData;
    case "jewelcrafting":
      return (await import("./jewelcrafting")).jewelcraftingData;
    case "leatherworking":
      return (await import("./leatherworking")).leatherworkingData;
    case "tailoring":
      return (await import("./tailoring")).tailoringData;
  }
}
