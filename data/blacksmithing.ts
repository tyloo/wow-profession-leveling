import type { ProfessionData } from "@/lib/types";

export const blacksmithingData: ProfessionData = {
  meta: {
    slug: "blacksmithing",
    name: "Blacksmithing",
    icon: "⚒️",
    color: "#8B8B8B",
  },
  ranges: [
    // ---------------------------------------------------------------------------
    // 1 - 25 : Rough Sharpening Stone
    // ---------------------------------------------------------------------------
    {
      id: "bs-range-1-25",
      skillStart: 1,
      skillEnd: 25,
      recipes: [
        {
          id: "bs-rough-sharpening-stone",
          name: "Rough Sharpening Stone",
          craftCount: 25,
          materials: [
            {
              id: "bs-mat-rough-stone-1",
              name: "Rough Stone",
              quantity: 1,
              source: { type: "farming", name: "Mining" },
            },
          ],
        },
      ],
    },

    // ---------------------------------------------------------------------------
    // 25 - 65 : Rough Grinding Stone
    // ---------------------------------------------------------------------------
    {
      id: "bs-range-25-65",
      skillStart: 25,
      skillEnd: 65,
      recipes: [
        {
          id: "bs-rough-grinding-stone",
          name: "Rough Grinding Stone",
          craftCount: 40,
          materials: [
            {
              id: "bs-mat-rough-stone-2",
              name: "Rough Stone",
              quantity: 2,
              source: { type: "farming", name: "Mining" },
            },
          ],
        },
      ],
    },

    // ---------------------------------------------------------------------------
    // 65 - 75 : Coarse Sharpening Stone
    // ---------------------------------------------------------------------------
    {
      id: "bs-range-65-75",
      skillStart: 65,
      skillEnd: 75,
      recipes: [
        {
          id: "bs-coarse-sharpening-stone",
          name: "Coarse Sharpening Stone",
          craftCount: 10,
          materials: [
            {
              id: "bs-mat-coarse-stone-1",
              name: "Coarse Stone",
              quantity: 1,
              source: { type: "farming", name: "Mining" },
            },
          ],
        },
      ],
    },

    // ---------------------------------------------------------------------------
    // 75 - 100 : Coarse Grinding Stone
    // ---------------------------------------------------------------------------
    {
      id: "bs-range-75-100",
      skillStart: 75,
      skillEnd: 100,
      recipes: [
        {
          id: "bs-coarse-grinding-stone",
          name: "Coarse Grinding Stone",
          craftCount: 25,
          materials: [
            {
              id: "bs-mat-coarse-stone-2",
              name: "Coarse Stone",
              quantity: 2,
              source: { type: "farming", name: "Mining" },
            },
          ],
        },
      ],
    },

    // ---------------------------------------------------------------------------
    // 100 - 105 : Silver Rod
    // ---------------------------------------------------------------------------
    {
      id: "bs-range-100-105",
      skillStart: 100,
      skillEnd: 105,
      recipes: [
        {
          id: "bs-silver-rod",
          name: "Silver Rod",
          craftCount: 5,
          materials: [
            {
              id: "bs-mat-silver-bar",
              name: "Silver Bar",
              quantity: 1,
              source: { type: "farming", name: "Mining / Smelting" },
            },
            {
              id: "bs-mat-rough-grinding-stone",
              name: "Rough Grinding Stone",
              quantity: 2,
              source: { type: "farming", name: "Mining" },
            },
          ],
        },
      ],
    },

    // ---------------------------------------------------------------------------
    // 105 - 125 : Rough Bronze Leggings
    // ---------------------------------------------------------------------------
    {
      id: "bs-range-105-125",
      skillStart: 105,
      skillEnd: 125,
      recipes: [
        {
          id: "bs-rough-bronze-leggings",
          name: "Rough Bronze Leggings",
          craftCount: 20,
          materials: [
            {
              id: "bs-mat-bronze-bar-1",
              name: "Bronze Bar",
              quantity: 6,
              source: { type: "farming", name: "Mining / Smelting" },
            },
            {
              id: "bs-mat-coarse-grinding-stone",
              name: "Coarse Grinding Stone",
              quantity: 1,
              source: { type: "farming", name: "Mining" },
            },
          ],
        },
      ],
    },

    // ---------------------------------------------------------------------------
    // 125 - 150 : Heavy Grinding Stone
    // ---------------------------------------------------------------------------
    {
      id: "bs-range-125-150",
      skillStart: 125,
      skillEnd: 150,
      recipes: [
        {
          id: "bs-heavy-grinding-stone",
          name: "Heavy Grinding Stone",
          craftCount: 25,
          materials: [
            {
              id: "bs-mat-heavy-stone",
              name: "Heavy Stone",
              quantity: 3,
              source: { type: "farming", name: "Mining" },
            },
          ],
        },
      ],
    },

    // ---------------------------------------------------------------------------
    // 150 - 165 : Patterned Bronze Bracers
    // ---------------------------------------------------------------------------
    {
      id: "bs-range-150-165",
      skillStart: 150,
      skillEnd: 165,
      recipes: [
        {
          id: "bs-patterned-bronze-bracers",
          name: "Patterned Bronze Bracers",
          craftCount: 15,
          materials: [
            {
              id: "bs-mat-bronze-bar-2",
              name: "Bronze Bar",
              quantity: 5,
              source: { type: "farming", name: "Mining / Smelting" },
            },
            {
              id: "bs-mat-coarse-grinding-stone-2",
              name: "Coarse Grinding Stone",
              quantity: 2,
              source: { type: "farming", name: "Mining" },
            },
          ],
        },
      ],
    },

    // ---------------------------------------------------------------------------
    // 165 - 185 : Green Iron Leggings
    // ---------------------------------------------------------------------------
    {
      id: "bs-range-165-185",
      skillStart: 165,
      skillEnd: 185,
      recipes: [
        {
          id: "bs-green-iron-leggings",
          name: "Green Iron Leggings",
          craftCount: 20,
          materials: [
            {
              id: "bs-mat-iron-bar-1",
              name: "Iron Bar",
              quantity: 8,
              source: { type: "farming", name: "Mining / Smelting" },
            },
            {
              id: "bs-mat-green-dye-1",
              name: "Green Dye",
              quantity: 1,
              source: { type: "npc", name: "Trade Goods Vendor" },
            },
            {
              id: "bs-mat-heavy-grinding-stone",
              name: "Heavy Grinding Stone",
              quantity: 1,
              source: { type: "farming", name: "Mining" },
            },
          ],
        },
      ],
    },

    // ---------------------------------------------------------------------------
    // 185 - 200 : Green Iron Bracers
    // ---------------------------------------------------------------------------
    {
      id: "bs-range-185-200",
      skillStart: 185,
      skillEnd: 200,
      recipes: [
        {
          id: "bs-green-iron-bracers",
          name: "Green Iron Bracers",
          craftCount: 15,
          materials: [
            {
              id: "bs-mat-iron-bar-2",
              name: "Iron Bar",
              quantity: 6,
              source: { type: "farming", name: "Mining / Smelting" },
            },
            {
              id: "bs-mat-green-dye-2",
              name: "Green Dye",
              quantity: 1,
              source: { type: "npc", name: "Trade Goods Vendor" },
            },
          ],
        },
      ],
    },

    // ---------------------------------------------------------------------------
    // 200 - 210 : Solid Grinding Stone
    // ---------------------------------------------------------------------------
    {
      id: "bs-range-200-210",
      skillStart: 200,
      skillEnd: 210,
      recipes: [
        {
          id: "bs-solid-grinding-stone",
          name: "Solid Grinding Stone",
          craftCount: 10,
          materials: [
            {
              id: "bs-mat-solid-stone",
              name: "Solid Stone",
              quantity: 4,
              source: { type: "farming", name: "Mining" },
            },
          ],
        },
      ],
    },

    // ---------------------------------------------------------------------------
    // 210 - 225 : Heavy Mithril Gauntlet
    // ---------------------------------------------------------------------------
    {
      id: "bs-range-210-225",
      skillStart: 210,
      skillEnd: 225,
      recipes: [
        {
          id: "bs-heavy-mithril-gauntlet",
          name: "Heavy Mithril Gauntlet",
          craftCount: 15,
          materials: [
            {
              id: "bs-mat-mithril-bar-1",
              name: "Mithril Bar",
              quantity: 6,
              source: { type: "farming", name: "Mining / Smelting" },
            },
            {
              id: "bs-mat-mageweave-cloth-1",
              name: "Mageweave Cloth",
              quantity: 4,
              source: { type: "farming", name: "Cloth drops" },
            },
          ],
        },
      ],
    },

    // ---------------------------------------------------------------------------
    // 225 - 250 : Mithril Coif
    // ---------------------------------------------------------------------------
    {
      id: "bs-range-225-250",
      skillStart: 225,
      skillEnd: 250,
      recipes: [
        {
          id: "bs-mithril-coif",
          name: "Mithril Coif",
          craftCount: 25,
          materials: [
            {
              id: "bs-mat-mithril-bar-2",
              name: "Mithril Bar",
              quantity: 10,
              source: { type: "farming", name: "Mining / Smelting" },
            },
            {
              id: "bs-mat-mageweave-cloth-2",
              name: "Mageweave Cloth",
              quantity: 6,
              source: { type: "farming", name: "Cloth drops" },
            },
          ],
        },
      ],
    },

    // ---------------------------------------------------------------------------
    // 250 - 260 : Dense Sharpening Stone
    // ---------------------------------------------------------------------------
    {
      id: "bs-range-250-260",
      skillStart: 250,
      skillEnd: 260,
      recipes: [
        {
          id: "bs-dense-sharpening-stone",
          name: "Dense Sharpening Stone",
          craftCount: 10,
          materials: [
            {
              id: "bs-mat-dense-stone",
              name: "Dense Stone",
              quantity: 1,
              source: { type: "farming", name: "Mining" },
            },
          ],
        },
      ],
    },

    // ---------------------------------------------------------------------------
    // 260 - 275 : Thorium Bracers
    // ---------------------------------------------------------------------------
    {
      id: "bs-range-260-275",
      skillStart: 260,
      skillEnd: 275,
      recipes: [
        {
          id: "bs-thorium-bracers",
          name: "Thorium Bracers",
          craftCount: 15,
          materials: [
            {
              id: "bs-mat-thorium-bar-1",
              name: "Thorium Bar",
              quantity: 12,
              source: { type: "farming", name: "Mining / Smelting" },
            },
            {
              id: "bs-mat-blue-sapphire",
              name: "Blue Sapphire",
              quantity: 1,
              source: { type: "farming", name: "Mining / Prospecting" },
            },
          ],
        },
      ],
    },

    // ---------------------------------------------------------------------------
    // 275 - 295 : Imperial Plate Bracers
    // ---------------------------------------------------------------------------
    {
      id: "bs-range-275-295",
      skillStart: 275,
      skillEnd: 295,
      recipes: [
        {
          id: "bs-imperial-plate-bracers",
          name: "Imperial Plate Bracers",
          craftCount: 20,
          materials: [
            {
              id: "bs-mat-thorium-bar-2",
              name: "Thorium Bar",
              quantity: 12,
              source: { type: "farming", name: "Mining / Smelting" },
            },
          ],
        },
      ],
    },

    // ---------------------------------------------------------------------------
    // 295 - 300 : Imperial Plate Boots
    // ---------------------------------------------------------------------------
    {
      id: "bs-range-295-300",
      skillStart: 295,
      skillEnd: 300,
      recipes: [
        {
          id: "bs-imperial-plate-boots",
          name: "Imperial Plate Boots",
          craftCount: 5,
          materials: [
            {
              id: "bs-mat-thorium-bar-3",
              name: "Thorium Bar",
              quantity: 18,
              source: { type: "farming", name: "Mining / Smelting" },
            },
          ],
        },
      ],
    },

    // ---------------------------------------------------------------------------
    // 300 - 305 : Fel Weightstone
    // ---------------------------------------------------------------------------
    {
      id: "bs-range-300-305",
      skillStart: 300,
      skillEnd: 305,
      recipes: [
        {
          id: "bs-fel-weightstone",
          name: "Fel Weightstone",
          craftCount: 5,
          materials: [
            {
              id: "bs-mat-fel-iron-bar-1",
              name: "Fel Iron Bar",
              quantity: 1,
              source: { type: "farming", name: "Mining / Smelting" },
            },
            {
              id: "bs-mat-netherweave-cloth-1",
              name: "Netherweave Cloth",
              quantity: 1,
              source: { type: "farming", name: "Cloth drops" },
            },
          ],
        },
      ],
    },

    // ---------------------------------------------------------------------------
    // 305 - 320 : Fel Iron Plate Belt
    // ---------------------------------------------------------------------------
    {
      id: "bs-range-305-320",
      skillStart: 305,
      skillEnd: 320,
      recipes: [
        {
          id: "bs-fel-iron-plate-belt",
          name: "Fel Iron Plate Belt",
          craftCount: 15,
          materials: [
            {
              id: "bs-mat-fel-iron-bar-2",
              name: "Fel Iron Bar",
              quantity: 4,
              source: { type: "farming", name: "Mining / Smelting" },
            },
          ],
        },
      ],
    },

    // ---------------------------------------------------------------------------
    // 320 - 325 : Fel Iron Plate Boots
    // ---------------------------------------------------------------------------
    {
      id: "bs-range-320-325",
      skillStart: 320,
      skillEnd: 325,
      recipes: [
        {
          id: "bs-fel-iron-plate-boots",
          name: "Fel Iron Plate Boots",
          craftCount: 5,
          materials: [
            {
              id: "bs-mat-fel-iron-bar-3",
              name: "Fel Iron Bar",
              quantity: 6,
              source: { type: "farming", name: "Mining / Smelting" },
            },
          ],
        },
      ],
    },

    // ---------------------------------------------------------------------------
    // 325 - 340 : Lesser Ward of Shielding
    // ---------------------------------------------------------------------------
    {
      id: "bs-range-325-340",
      skillStart: 325,
      skillEnd: 340,
      recipes: [
        {
          id: "bs-lesser-ward-of-shielding",
          name: "Lesser Ward of Shielding",
          craftCount: 15,
          materials: [
            {
              id: "bs-mat-adamantite-bar-1",
              name: "Adamantite Bar",
              quantity: 1,
              source: { type: "farming", name: "Mining / Smelting" },
            },
            {
              id: "bs-mat-netherweave-cloth-2",
              name: "Netherweave Cloth",
              quantity: 1,
              source: { type: "farming", name: "Cloth drops" },
            },
          ],
        },
      ],
    },

    // ---------------------------------------------------------------------------
    // 340 - 350 : Adamantite Cleaver
    // ---------------------------------------------------------------------------
    {
      id: "bs-range-340-350",
      skillStart: 340,
      skillEnd: 350,
      recipes: [
        {
          id: "bs-adamantite-cleaver",
          name: "Adamantite Cleaver",
          craftCount: 10,
          materials: [
            {
              id: "bs-mat-adamantite-bar-2",
              name: "Adamantite Bar",
              quantity: 8,
              source: { type: "farming", name: "Mining / Smelting" },
            },
          ],
        },
      ],
    },

    // ---------------------------------------------------------------------------
    // 350 - 360 : Felsteel Helm
    // ---------------------------------------------------------------------------
    {
      id: "bs-range-350-360",
      skillStart: 350,
      skillEnd: 360,
      recipes: [
        {
          id: "bs-felsteel-helm",
          name: "Felsteel Helm",
          craftCount: 10,
          materials: [
            {
              id: "bs-mat-felsteel-bar",
              name: "Felsteel Bar",
              quantity: 3,
              source: { type: "farming", name: "Mining / Smelting" },
            },
            {
              id: "bs-mat-arcane-dust",
              name: "Arcane Dust",
              quantity: 2,
              source: { type: "farming", name: "Disenchanting" },
            },
          ],
        },
      ],
    },

    // ---------------------------------------------------------------------------
    // 360 - 375 : Adamantite Weightstone
    // ---------------------------------------------------------------------------
    {
      id: "bs-range-360-375",
      skillStart: 360,
      skillEnd: 375,
      recipes: [
        {
          id: "bs-adamantite-weightstone",
          name: "Adamantite Weightstone",
          craftCount: 15,
          materials: [
            {
              id: "bs-mat-adamantite-bar-3",
              name: "Adamantite Bar",
              quantity: 1,
              source: { type: "farming", name: "Mining / Smelting" },
            },
            {
              id: "bs-mat-netherweave-cloth-3",
              name: "Netherweave Cloth",
              quantity: 2,
              source: { type: "farming", name: "Cloth drops" },
            },
          ],
        },
      ],
    },
  ],
};
