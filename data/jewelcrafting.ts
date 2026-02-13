import type { ProfessionData } from "@/lib/types";

export const jewelcraftingData: ProfessionData = {
  meta: {
    slug: "jewelcrafting",
    name: "Jewelcrafting",
    icon: "💎",
    color: "#FF69B4",
  },
  ranges: [
    {
      id: "jewelcrafting-range-1-20",
      skillStart: 1,
      skillEnd: 20,
      recipes: [
        {
          id: "jewelcrafting-delicate-copper-wire",
          name: "Delicate Copper Wire",
          craftCount: 20,
          materials: [
            {
              id: "jewelcrafting-mat-copper-bar",
              name: "Copper Bar",
              quantity: 2,
              source: { type: "farming", name: "Mining / Smelting" },
            },
          ],
        },
      ],
    },
    {
      id: "jewelcrafting-range-20-30",
      skillStart: 20,
      skillEnd: 30,
      recipes: [
        {
          id: "jewelcrafting-tigerseye-band",
          name: "Tigerseye Band",
          craftCount: 10,
          materials: [
            {
              id: "jewelcrafting-mat-tigerseye",
              name: "Tigerseye",
              quantity: 1,
              source: { type: "farming", name: "Mining / Prospecting" },
            },
            {
              id: "jewelcrafting-mat-delicate-copper-wire",
              name: "Delicate Copper Wire",
              quantity: 1,
              source: { type: "farming", name: "Self-crafted" },
            },
          ],
        },
      ],
    },
    {
      id: "jewelcrafting-range-30-50",
      skillStart: 30,
      skillEnd: 50,
      recipes: [
        {
          id: "jewelcrafting-bronze-setting",
          name: "Bronze Setting",
          craftCount: 20,
          materials: [
            {
              id: "jewelcrafting-mat-bronze-bar",
              name: "Bronze Bar",
              quantity: 2,
              source: { type: "farming", name: "Mining / Smelting" },
            },
          ],
        },
      ],
    },
    {
      id: "jewelcrafting-range-50-75",
      skillStart: 50,
      skillEnd: 75,
      recipes: [
        {
          id: "jewelcrafting-solid-bronze-ring",
          name: "Solid Bronze Ring",
          craftCount: 25,
          materials: [
            {
              id: "jewelcrafting-mat-bronze-bar-2",
              name: "Bronze Bar",
              quantity: 4,
              source: { type: "farming", name: "Mining / Smelting" },
            },
          ],
        },
      ],
    },
    {
      id: "jewelcrafting-range-75-80",
      skillStart: 75,
      skillEnd: 80,
      recipes: [
        {
          id: "jewelcrafting-elegant-silver-ring",
          name: "Elegant Silver Ring",
          craftCount: 5,
          materials: [
            {
              id: "jewelcrafting-mat-silver-bar",
              name: "Silver Bar",
              quantity: 2,
              source: { type: "farming", name: "Mining / Smelting" },
            },
          ],
        },
      ],
    },
    {
      id: "jewelcrafting-range-80-100",
      skillStart: 80,
      skillEnd: 100,
      recipes: [
        {
          id: "jewelcrafting-ring-of-silver-might",
          name: "Ring of Silver Might",
          craftCount: 20,
          materials: [
            {
              id: "jewelcrafting-mat-silver-bar-2",
              name: "Silver Bar",
              quantity: 2,
              source: { type: "farming", name: "Mining / Smelting" },
            },
          ],
        },
      ],
    },
    {
      id: "jewelcrafting-range-100-110",
      skillStart: 100,
      skillEnd: 110,
      recipes: [
        {
          id: "jewelcrafting-heavy-iron-knuckles",
          name: "Heavy Iron Knuckles",
          craftCount: 10,
          materials: [
            {
              id: "jewelcrafting-mat-iron-bar",
              name: "Iron Bar",
              quantity: 8,
              source: { type: "farming", name: "Mining / Smelting" },
            },
            {
              id: "jewelcrafting-mat-heavy-grinding-stone",
              name: "Heavy Grinding Stone",
              quantity: 2,
              source: {
                type: "farming",
                name: "Blacksmithing (self-craft)",
              },
            },
          ],
        },
      ],
    },
    {
      id: "jewelcrafting-range-110-120",
      skillStart: 110,
      skillEnd: 120,
      recipes: [
        {
          id: "jewelcrafting-pendant-of-the-agate-shield",
          name: "Pendant of the Agate Shield",
          craftCount: 10,
          materials: [
            {
              id: "jewelcrafting-mat-moss-agate",
              name: "Moss Agate",
              quantity: 1,
              source: { type: "farming", name: "Mining / Prospecting" },
            },
            {
              id: "jewelcrafting-mat-silver-bar-3",
              name: "Silver Bar",
              quantity: 1,
              source: { type: "farming", name: "Mining / Smelting" },
            },
          ],
        },
      ],
    },
    {
      id: "jewelcrafting-range-120-150",
      skillStart: 120,
      skillEnd: 150,
      recipes: [
        {
          id: "jewelcrafting-mithril-filigree",
          name: "Mithril Filigree",
          craftCount: 30,
          materials: [
            {
              id: "jewelcrafting-mat-mithril-bar",
              name: "Mithril Bar",
              quantity: 2,
              source: { type: "farming", name: "Mining / Smelting" },
            },
          ],
        },
      ],
    },
    {
      id: "jewelcrafting-range-150-180",
      skillStart: 150,
      skillEnd: 180,
      recipes: [
        {
          id: "jewelcrafting-engraved-truesilver-ring",
          name: "Engraved Truesilver Ring",
          craftCount: 30,
          materials: [
            {
              id: "jewelcrafting-mat-truesilver-bar",
              name: "Truesilver Bar",
              quantity: 2,
              source: { type: "farming", name: "Mining / Smelting" },
            },
            {
              id: "jewelcrafting-mat-mithril-filigree",
              name: "Mithril Filigree",
              quantity: 1,
              source: { type: "farming", name: "Self-crafted" },
            },
          ],
        },
      ],
    },
    {
      id: "jewelcrafting-range-180-200",
      skillStart: 180,
      skillEnd: 200,
      recipes: [
        {
          id: "jewelcrafting-citrine-ring-of-rapid-healing",
          name: "Citrine Ring of Rapid Healing",
          craftCount: 20,
          materials: [
            {
              id: "jewelcrafting-mat-citrine",
              name: "Citrine",
              quantity: 1,
              source: { type: "farming", name: "Mining / Prospecting" },
            },
            {
              id: "jewelcrafting-mat-thorium-setting",
              name: "Thorium Setting",
              quantity: 1,
              source: { type: "farming", name: "Self-crafted" },
            },
          ],
        },
      ],
    },
    {
      id: "jewelcrafting-range-200-225",
      skillStart: 200,
      skillEnd: 225,
      recipes: [
        {
          id: "jewelcrafting-thorium-setting",
          name: "Thorium Setting",
          craftCount: 25,
          materials: [
            {
              id: "jewelcrafting-mat-thorium-bar",
              name: "Thorium Bar",
              quantity: 1,
              source: { type: "farming", name: "Mining / Smelting" },
            },
          ],
        },
      ],
    },
    {
      id: "jewelcrafting-range-225-250",
      skillStart: 225,
      skillEnd: 250,
      recipes: [
        {
          id: "jewelcrafting-simple-opal-ring",
          name: "Simple Opal Ring",
          craftCount: 25,
          materials: [
            {
              id: "jewelcrafting-mat-large-opal",
              name: "Large Opal",
              quantity: 1,
              source: { type: "farming", name: "Mining / Prospecting" },
            },
            {
              id: "jewelcrafting-mat-thorium-setting-2",
              name: "Thorium Setting",
              quantity: 1,
              source: { type: "farming", name: "Self-crafted" },
            },
          ],
        },
      ],
    },
    {
      id: "jewelcrafting-range-250-260",
      skillStart: 250,
      skillEnd: 260,
      recipes: [
        {
          id: "jewelcrafting-diamond-focus-ring",
          name: "Diamond Focus Ring",
          craftCount: 10,
          materials: [
            {
              id: "jewelcrafting-mat-azerothian-diamond",
              name: "Azerothian Diamond",
              quantity: 1,
              source: { type: "farming", name: "Mining / Prospecting" },
            },
            {
              id: "jewelcrafting-mat-thorium-setting-3",
              name: "Thorium Setting",
              quantity: 1,
              source: { type: "farming", name: "Self-crafted" },
            },
          ],
        },
      ],
    },
    {
      id: "jewelcrafting-range-260-280",
      skillStart: 260,
      skillEnd: 280,
      recipes: [
        {
          id: "jewelcrafting-emerald-lion-ring",
          name: "Emerald Lion Ring",
          craftCount: 20,
          materials: [
            {
              id: "jewelcrafting-mat-huge-emerald",
              name: "Huge Emerald",
              quantity: 1,
              source: { type: "farming", name: "Mining / Prospecting" },
            },
            {
              id: "jewelcrafting-mat-thorium-setting-4",
              name: "Thorium Setting",
              quantity: 1,
              source: { type: "farming", name: "Self-crafted" },
            },
          ],
        },
      ],
    },
    {
      id: "jewelcrafting-range-280-290",
      skillStart: 280,
      skillEnd: 290,
      recipes: [
        {
          id: "jewelcrafting-ruby-serpent",
          name: "Ruby Serpent",
          craftCount: 10,
          materials: [
            {
              id: "jewelcrafting-mat-star-ruby",
              name: "Star Ruby",
              quantity: 2,
              source: { type: "farming", name: "Mining / Prospecting" },
            },
            {
              id: "jewelcrafting-mat-thorium-setting-5",
              name: "Thorium Setting",
              quantity: 1,
              source: { type: "farming", name: "Self-crafted" },
            },
          ],
        },
      ],
    },
    {
      id: "jewelcrafting-range-290-300",
      skillStart: 290,
      skillEnd: 300,
      recipes: [
        {
          id: "jewelcrafting-sapphire-pendant-of-winter-night",
          name: "Sapphire Pendant of Winter Night",
          craftCount: 10,
          materials: [
            {
              id: "jewelcrafting-mat-blue-sapphire",
              name: "Blue Sapphire",
              quantity: 2,
              source: { type: "farming", name: "Mining / Prospecting" },
            },
            {
              id: "jewelcrafting-mat-thorium-setting-6",
              name: "Thorium Setting",
              quantity: 1,
              source: { type: "farming", name: "Self-crafted" },
            },
          ],
        },
      ],
    },
    {
      id: "jewelcrafting-range-300-315",
      skillStart: 300,
      skillEnd: 315,
      recipes: [
        {
          id: "jewelcrafting-brilliant-blood-garnet",
          name: "Brilliant Blood Garnet",
          craftCount: 15,
          materials: [
            {
              id: "jewelcrafting-mat-blood-garnet",
              name: "Blood Garnet",
              quantity: 1,
              source: {
                type: "farming",
                name: "Mining / Prospecting (Outland)",
              },
            },
          ],
        },
      ],
    },
    {
      id: "jewelcrafting-range-315-325",
      skillStart: 315,
      skillEnd: 325,
      recipes: [
        {
          id: "jewelcrafting-glinting-flame-spessarite",
          name: "Glinting Flame Spessarite",
          craftCount: 10,
          materials: [
            {
              id: "jewelcrafting-mat-flame-spessarite",
              name: "Flame Spessarite",
              quantity: 1,
              source: {
                type: "farming",
                name: "Mining / Prospecting (Outland)",
              },
            },
          ],
        },
      ],
    },
    {
      id: "jewelcrafting-range-325-335",
      skillStart: 325,
      skillEnd: 335,
      recipes: [
        {
          id: "jewelcrafting-sparkling-azure-moonstone",
          name: "Sparkling Azure Moonstone",
          craftCount: 10,
          materials: [
            {
              id: "jewelcrafting-mat-azure-moonstone",
              name: "Azure Moonstone",
              quantity: 1,
              source: {
                type: "farming",
                name: "Mining / Prospecting (Outland)",
              },
            },
          ],
        },
      ],
    },
    {
      id: "jewelcrafting-range-335-350",
      skillStart: 335,
      skillEnd: 350,
      recipes: [
        {
          id: "jewelcrafting-heavy-adamantite-ring",
          name: "Heavy Adamantite Ring",
          craftCount: 15,
          materials: [
            {
              id: "jewelcrafting-mat-adamantite-bar",
              name: "Adamantite Bar",
              quantity: 4,
              source: { type: "farming", name: "Mining / Smelting" },
            },
            {
              id: "jewelcrafting-mat-mercurial-adamantite",
              name: "Mercurial Adamantite",
              quantity: 1,
              source: { type: "farming", name: "Self-crafted" },
            },
          ],
        },
      ],
    },
    {
      id: "jewelcrafting-range-350-365",
      skillStart: 350,
      skillEnd: 365,
      recipes: [
        {
          id: "jewelcrafting-mercurial-adamantite",
          name: "Mercurial Adamantite",
          craftCount: 15,
          materials: [
            {
              id: "jewelcrafting-mat-adamantite-bar-2",
              name: "Adamantite Bar",
              quantity: 4,
              source: { type: "farming", name: "Mining / Smelting" },
            },
            {
              id: "jewelcrafting-mat-primal-earth",
              name: "Primal Earth",
              quantity: 1,
              source: { type: "farming", name: "Mining / Mob drops" },
            },
          ],
        },
      ],
    },
    {
      id: "jewelcrafting-range-365-375",
      skillStart: 365,
      skillEnd: 375,
      recipes: [
        {
          id: "jewelcrafting-thick-felsteel-necklace",
          name: "Thick Felsteel Necklace",
          craftCount: 10,
          materials: [
            {
              id: "jewelcrafting-mat-felsteel-bar",
              name: "Felsteel Bar",
              quantity: 2,
              source: { type: "farming", name: "Mining / Smelting" },
            },
            {
              id: "jewelcrafting-mat-mercurial-adamantite-2",
              name: "Mercurial Adamantite",
              quantity: 1,
              source: { type: "farming", name: "Self-crafted" },
            },
          ],
        },
      ],
    },
  ],
};
