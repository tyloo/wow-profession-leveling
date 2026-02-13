import type { ProfessionData } from "@/lib/types";

export const enchantingData: ProfessionData = {
  meta: {
    slug: "enchanting",
    name: "Enchanting",
    icon: "✨",
    color: "#6495ED",
  },
  ranges: [
    {
      id: "ench-range-1-50",
      skillStart: 1,
      skillEnd: 50,
      recipes: [
        {
          id: "ench-bracer-minor-health",
          name: "Enchant Bracer - Minor Health",
          craftCount: 50,
          materials: [
            {
              id: "ench-mat-strange-dust",
              name: "Strange Dust",
              quantity: 1,
              source: { type: "farming", name: "Disenchanting" },
            },
          ],
        },
      ],
    },
    {
      id: "ench-range-50-90",
      skillStart: 50,
      skillEnd: 90,
      recipes: [
        {
          id: "ench-bracer-minor-stamina",
          name: "Enchant Bracer - Minor Stamina",
          craftCount: 40,
          materials: [
            {
              id: "ench-mat-strange-dust-2",
              name: "Strange Dust",
              quantity: 3,
              source: { type: "farming", name: "Disenchanting" },
            },
          ],
        },
      ],
    },
    {
      id: "ench-range-90-100",
      skillStart: 90,
      skillEnd: 100,
      recipes: [
        {
          id: "ench-greater-magic-wand",
          name: "Greater Magic Wand",
          craftCount: 10,
          materials: [
            {
              id: "ench-mat-simple-wood",
              name: "Simple Wood",
              quantity: 1,
              source: { type: "npc", name: "Trade Goods Vendor" },
            },
            {
              id: "ench-mat-greater-magic-essence",
              name: "Greater Magic Essence",
              quantity: 1,
              source: { type: "farming", name: "Disenchanting" },
            },
          ],
        },
      ],
    },
    {
      id: "ench-range-100-120",
      skillStart: 100,
      skillEnd: 120,
      recipes: [
        {
          id: "ench-bracer-minor-agility",
          name: "Enchant Bracer - Minor Agility",
          craftCount: 20,
          materials: [
            {
              id: "ench-mat-strange-dust-3",
              name: "Strange Dust",
              quantity: 2,
              source: { type: "farming", name: "Disenchanting" },
            },
            {
              id: "ench-mat-greater-magic-essence-2",
              name: "Greater Magic Essence",
              quantity: 1,
              source: { type: "farming", name: "Disenchanting" },
            },
          ],
        },
      ],
    },
    {
      id: "ench-range-120-150",
      skillStart: 120,
      skillEnd: 150,
      recipes: [
        {
          id: "ench-bracer-lesser-stamina",
          name: "Enchant Bracer - Lesser Stamina",
          craftCount: 30,
          materials: [
            {
              id: "ench-mat-soul-dust",
              name: "Soul Dust",
              quantity: 2,
              source: { type: "farming", name: "Disenchanting" },
            },
          ],
        },
      ],
    },
    {
      id: "ench-range-150-160",
      skillStart: 150,
      skillEnd: 160,
      recipes: [
        {
          id: "ench-cloak-minor-agility",
          name: "Enchant Cloak - Minor Agility",
          craftCount: 10,
          materials: [
            {
              id: "ench-mat-lesser-astral-essence",
              name: "Lesser Astral Essence",
              quantity: 1,
              source: { type: "farming", name: "Disenchanting" },
            },
          ],
        },
      ],
    },
    {
      id: "ench-range-160-185",
      skillStart: 160,
      skillEnd: 185,
      recipes: [
        {
          id: "ench-shield-lesser-stamina",
          name: "Enchant Shield - Lesser Stamina",
          craftCount: 25,
          materials: [
            {
              id: "ench-mat-soul-dust-2",
              name: "Soul Dust",
              quantity: 1,
              source: { type: "farming", name: "Disenchanting" },
            },
            {
              id: "ench-mat-lesser-astral-essence-2",
              name: "Lesser Astral Essence",
              quantity: 1,
              source: { type: "farming", name: "Disenchanting" },
            },
          ],
        },
      ],
    },
    {
      id: "ench-range-185-200",
      skillStart: 185,
      skillEnd: 200,
      recipes: [
        {
          id: "ench-bracer-strength",
          name: "Enchant Bracer - Strength",
          craftCount: 15,
          materials: [
            {
              id: "ench-mat-soul-dust-3",
              name: "Soul Dust",
              quantity: 1,
              source: { type: "farming", name: "Disenchanting" },
            },
            {
              id: "ench-mat-greater-astral-essence",
              name: "Greater Astral Essence",
              quantity: 2,
              source: { type: "farming", name: "Disenchanting" },
            },
          ],
        },
      ],
    },
    {
      id: "ench-range-200-220",
      skillStart: 200,
      skillEnd: 220,
      recipes: [
        {
          id: "ench-bracer-greater-stamina",
          name: "Enchant Bracer - Greater Stamina",
          craftCount: 20,
          materials: [
            {
              id: "ench-mat-dream-dust",
              name: "Dream Dust",
              quantity: 3,
              source: { type: "farming", name: "Disenchanting" },
            },
          ],
        },
      ],
    },
    {
      id: "ench-range-220-250",
      skillStart: 220,
      skillEnd: 250,
      recipes: [
        {
          id: "ench-cloak-greater-defense",
          name: "Enchant Cloak - Greater Defense",
          craftCount: 30,
          materials: [
            {
              id: "ench-mat-dream-dust-2",
              name: "Dream Dust",
              quantity: 3,
              source: { type: "farming", name: "Disenchanting" },
            },
          ],
        },
      ],
    },
    {
      id: "ench-range-250-265",
      skillStart: 250,
      skillEnd: 265,
      recipes: [
        {
          id: "ench-shield-greater-stamina",
          name: "Enchant Shield - Greater Stamina",
          craftCount: 15,
          materials: [
            {
              id: "ench-mat-dream-dust-3",
              name: "Dream Dust",
              quantity: 10,
              source: { type: "farming", name: "Disenchanting" },
            },
            {
              id: "ench-mat-greater-nether-essence",
              name: "Greater Nether Essence",
              quantity: 2,
              source: { type: "farming", name: "Disenchanting" },
            },
          ],
        },
      ],
    },
    {
      id: "ench-range-265-285",
      skillStart: 265,
      skillEnd: 285,
      recipes: [
        {
          id: "ench-boots-greater-stamina",
          name: "Enchant Boots - Greater Stamina",
          craftCount: 20,
          materials: [
            {
              id: "ench-mat-illusion-dust",
              name: "Illusion Dust",
              quantity: 10,
              source: { type: "farming", name: "Disenchanting" },
            },
          ],
        },
      ],
    },
    {
      id: "ench-range-285-300",
      skillStart: 285,
      skillEnd: 300,
      recipes: [
        {
          id: "ench-cloak-superior-defense",
          name: "Enchant Cloak - Superior Defense",
          craftCount: 15,
          materials: [
            {
              id: "ench-mat-illusion-dust-2",
              name: "Illusion Dust",
              quantity: 8,
              source: { type: "farming", name: "Disenchanting" },
            },
            {
              id: "ench-mat-greater-eternal-essence",
              name: "Greater Eternal Essence",
              quantity: 3,
              source: { type: "farming", name: "Disenchanting" },
            },
          ],
        },
      ],
    },
    {
      id: "ench-range-300-310",
      skillStart: 300,
      skillEnd: 310,
      recipes: [
        {
          id: "ench-bracer-assault",
          name: "Enchant Bracer - Assault",
          craftCount: 10,
          materials: [
            {
              id: "ench-mat-arcane-dust",
              name: "Arcane Dust",
              quantity: 6,
              source: { type: "farming", name: "Disenchanting" },
            },
          ],
        },
      ],
    },
    {
      id: "ench-range-310-320",
      skillStart: 310,
      skillEnd: 320,
      recipes: [
        {
          id: "ench-cloak-major-armor",
          name: "Enchant Cloak - Major Armor",
          craftCount: 10,
          materials: [
            {
              id: "ench-mat-arcane-dust-2",
              name: "Arcane Dust",
              quantity: 8,
              source: { type: "farming", name: "Disenchanting" },
            },
          ],
        },
      ],
    },
    {
      id: "ench-range-320-330",
      skillStart: 320,
      skillEnd: 330,
      recipes: [
        {
          id: "ench-boots-fortitude",
          name: "Enchant Boots - Fortitude",
          craftCount: 10,
          materials: [
            {
              id: "ench-mat-arcane-dust-3",
              name: "Arcane Dust",
              quantity: 12,
              source: { type: "farming", name: "Disenchanting" },
            },
          ],
        },
      ],
    },
    {
      id: "ench-range-330-340",
      skillStart: 330,
      skillEnd: 340,
      recipes: [
        {
          id: "ench-gloves-assault",
          name: "Enchant Gloves - Assault",
          craftCount: 10,
          materials: [
            {
              id: "ench-mat-arcane-dust-4",
              name: "Arcane Dust",
              quantity: 8,
              source: { type: "farming", name: "Disenchanting" },
            },
            {
              id: "ench-mat-greater-planar-essence",
              name: "Greater Planar Essence",
              quantity: 3,
              source: { type: "farming", name: "Disenchanting" },
            },
          ],
        },
      ],
    },
    {
      id: "ench-range-340-350",
      skillStart: 340,
      skillEnd: 350,
      recipes: [
        {
          id: "ench-chest-major-spirit",
          name: "Enchant Chest - Major Spirit",
          craftCount: 10,
          materials: [
            {
              id: "ench-mat-greater-planar-essence-2",
              name: "Greater Planar Essence",
              quantity: 2,
              source: { type: "farming", name: "Disenchanting" },
            },
            {
              id: "ench-mat-arcane-dust-5",
              name: "Arcane Dust",
              quantity: 2,
              source: { type: "farming", name: "Disenchanting" },
            },
          ],
        },
      ],
    },
    {
      id: "ench-range-350-360",
      skillStart: 350,
      skillEnd: 360,
      recipes: [
        {
          id: "ench-gloves-major-strength",
          name: "Enchant Gloves - Major Strength",
          craftCount: 10,
          materials: [
            {
              id: "ench-mat-arcane-dust-6",
              name: "Arcane Dust",
              quantity: 12,
              source: { type: "farming", name: "Disenchanting" },
            },
            {
              id: "ench-mat-greater-planar-essence-3",
              name: "Greater Planar Essence",
              quantity: 1,
              source: { type: "farming", name: "Disenchanting" },
            },
            {
              id: "ench-mat-large-prismatic-shard",
              name: "Large Prismatic Shard",
              quantity: 1,
              source: { type: "farming", name: "Disenchanting" },
            },
          ],
        },
      ],
    },
    {
      id: "ench-range-360-375",
      skillStart: 360,
      skillEnd: 375,
      recipes: [
        {
          id: "ench-ring-striking",
          name: "Enchant Ring - Striking",
          craftCount: 15,
          materials: [
            {
              id: "ench-mat-large-prismatic-shard-2",
              name: "Large Prismatic Shard",
              quantity: 1,
              source: { type: "farming", name: "Disenchanting" },
            },
            {
              id: "ench-mat-arcane-dust-7",
              name: "Arcane Dust",
              quantity: 8,
              source: { type: "farming", name: "Disenchanting" },
            },
          ],
        },
      ],
    },
  ],
};
