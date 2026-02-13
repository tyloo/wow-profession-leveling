import type { ProfessionData } from "@/lib/types";

export const alchemyData: ProfessionData = {
  meta: {
    slug: "alchemy",
    name: "Alchemy",
    icon: "🧪",
    color: "#B39EB5",
  },
  ranges: [
    {
      id: "alchemy-range-1-60",
      skillStart: 1,
      skillEnd: 60,
      recipes: [
        {
          id: "alchemy-minor-healing-potion",
          name: "Minor Healing Potion",
          craftCount: 60,
          materials: [
            {
              id: "alchemy-mat-peacebloom",
              name: "Peacebloom",
              quantity: 1,
              source: { type: "farming", name: "Herbalism" },
            },
            {
              id: "alchemy-mat-silverleaf",
              name: "Silverleaf",
              quantity: 1,
              source: { type: "farming", name: "Herbalism" },
            },
            {
              id: "alchemy-mat-empty-vial",
              name: "Empty Vial",
              quantity: 1,
              source: { type: "npc", name: "Alchemy Supplier" },
            },
          ],
        },
      ],
    },
    {
      id: "alchemy-range-60-110",
      skillStart: 60,
      skillEnd: 110,
      recipes: [
        {
          id: "alchemy-minor-mana-potion",
          name: "Minor Mana Potion",
          craftCount: 50,
          materials: [
            {
              id: "alchemy-mat-mageroyal",
              name: "Mageroyal",
              quantity: 1,
              source: { type: "farming", name: "Herbalism" },
            },
            {
              id: "alchemy-mat-silverleaf-2",
              name: "Silverleaf",
              quantity: 1,
              source: { type: "farming", name: "Herbalism" },
            },
            {
              id: "alchemy-mat-empty-vial-2",
              name: "Empty Vial",
              quantity: 1,
              source: { type: "npc", name: "Alchemy Supplier" },
            },
          ],
        },
      ],
    },
    {
      id: "alchemy-range-110-140",
      skillStart: 110,
      skillEnd: 140,
      recipes: [
        {
          id: "alchemy-healing-potion",
          name: "Healing Potion",
          craftCount: 30,
          materials: [
            {
              id: "alchemy-mat-bruiseweed",
              name: "Bruiseweed",
              quantity: 1,
              source: { type: "farming", name: "Herbalism" },
            },
            {
              id: "alchemy-mat-briarthorn",
              name: "Briarthorn",
              quantity: 1,
              source: { type: "farming", name: "Herbalism" },
            },
            {
              id: "alchemy-mat-leaded-vial",
              name: "Leaded Vial",
              quantity: 1,
              source: { type: "npc", name: "Alchemy Supplier" },
            },
          ],
        },
      ],
    },
    {
      id: "alchemy-range-140-155",
      skillStart: 140,
      skillEnd: 155,
      recipes: [
        {
          id: "alchemy-lesser-mana-potion",
          name: "Lesser Mana Potion",
          craftCount: 15,
          materials: [
            {
              id: "alchemy-mat-mageroyal-2",
              name: "Mageroyal",
              quantity: 1,
              source: { type: "farming", name: "Herbalism" },
            },
            {
              id: "alchemy-mat-stranglekelp",
              name: "Stranglekelp",
              quantity: 1,
              source: { type: "farming", name: "Herbalism" },
            },
            {
              id: "alchemy-mat-empty-vial-3",
              name: "Empty Vial",
              quantity: 1,
              source: { type: "npc", name: "Alchemy Supplier" },
            },
          ],
        },
      ],
    },
    {
      id: "alchemy-range-155-185",
      skillStart: 155,
      skillEnd: 185,
      recipes: [
        {
          id: "alchemy-greater-healing-potion",
          name: "Greater Healing Potion",
          craftCount: 30,
          materials: [
            {
              id: "alchemy-mat-liferoot",
              name: "Liferoot",
              quantity: 1,
              source: { type: "farming", name: "Herbalism" },
            },
            {
              id: "alchemy-mat-kingsblood",
              name: "Kingsblood",
              quantity: 1,
              source: { type: "farming", name: "Herbalism" },
            },
            {
              id: "alchemy-mat-leaded-vial-2",
              name: "Leaded Vial",
              quantity: 1,
              source: { type: "npc", name: "Alchemy Supplier" },
            },
          ],
        },
      ],
    },
    {
      id: "alchemy-range-185-210",
      skillStart: 185,
      skillEnd: 210,
      recipes: [
        {
          id: "alchemy-elixir-of-agility",
          name: "Elixir of Agility",
          craftCount: 25,
          materials: [
            {
              id: "alchemy-mat-stranglekelp-2",
              name: "Stranglekelp",
              quantity: 1,
              source: { type: "farming", name: "Herbalism" },
            },
            {
              id: "alchemy-mat-goldthorn",
              name: "Goldthorn",
              quantity: 1,
              source: { type: "farming", name: "Herbalism" },
            },
            {
              id: "alchemy-mat-leaded-vial-3",
              name: "Leaded Vial",
              quantity: 1,
              source: { type: "npc", name: "Alchemy Supplier" },
            },
          ],
        },
      ],
    },
    {
      id: "alchemy-range-210-230",
      skillStart: 210,
      skillEnd: 230,
      recipes: [
        {
          id: "alchemy-elixir-of-greater-defense",
          name: "Elixir of Greater Defense",
          craftCount: 20,
          materials: [
            {
              id: "alchemy-mat-wild-steelbloom",
              name: "Wild Steelbloom",
              quantity: 1,
              source: { type: "farming", name: "Herbalism" },
            },
            {
              id: "alchemy-mat-goldthorn-2",
              name: "Goldthorn",
              quantity: 1,
              source: { type: "farming", name: "Herbalism" },
            },
            {
              id: "alchemy-mat-leaded-vial-4",
              name: "Leaded Vial",
              quantity: 1,
              source: { type: "npc", name: "Alchemy Supplier" },
            },
          ],
        },
      ],
    },
    {
      id: "alchemy-range-230-250",
      skillStart: 230,
      skillEnd: 250,
      recipes: [
        {
          id: "alchemy-superior-mana-potion",
          name: "Superior Mana Potion",
          craftCount: 20,
          materials: [
            {
              id: "alchemy-mat-sungrass",
              name: "Sungrass",
              quantity: 2,
              source: { type: "farming", name: "Herbalism" },
            },
            {
              id: "alchemy-mat-blindweed",
              name: "Blindweed",
              quantity: 2,
              source: { type: "farming", name: "Herbalism" },
            },
            {
              id: "alchemy-mat-crystal-vial",
              name: "Crystal Vial",
              quantity: 1,
              source: { type: "npc", name: "Alchemy Supplier" },
            },
          ],
        },
      ],
    },
    {
      id: "alchemy-range-250-265",
      skillStart: 250,
      skillEnd: 265,
      recipes: [
        {
          id: "alchemy-elixir-of-greater-agility",
          name: "Elixir of Greater Agility",
          craftCount: 15,
          materials: [
            {
              id: "alchemy-mat-sungrass-2",
              name: "Sungrass",
              quantity: 1,
              source: { type: "farming", name: "Herbalism" },
            },
            {
              id: "alchemy-mat-goldthorn-3",
              name: "Goldthorn",
              quantity: 1,
              source: { type: "farming", name: "Herbalism" },
            },
            {
              id: "alchemy-mat-crystal-vial-2",
              name: "Crystal Vial",
              quantity: 1,
              source: { type: "npc", name: "Alchemy Supplier" },
            },
          ],
        },
      ],
    },
    {
      id: "alchemy-range-265-285",
      skillStart: 265,
      skillEnd: 285,
      recipes: [
        {
          id: "alchemy-elixir-of-the-mongoose",
          name: "Elixir of the Mongoose",
          craftCount: 20,
          materials: [
            {
              id: "alchemy-mat-mountain-silversage",
              name: "Mountain Silversage",
              quantity: 2,
              source: { type: "farming", name: "Herbalism" },
            },
            {
              id: "alchemy-mat-plague-bloom",
              name: "Plague Bloom",
              quantity: 2,
              source: { type: "farming", name: "Herbalism" },
            },
            {
              id: "alchemy-mat-crystal-vial-3",
              name: "Crystal Vial",
              quantity: 1,
              source: { type: "npc", name: "Alchemy Supplier" },
            },
          ],
        },
      ],
    },
    {
      id: "alchemy-range-285-300",
      skillStart: 285,
      skillEnd: 300,
      recipes: [
        {
          id: "alchemy-major-healing-potion",
          name: "Major Healing Potion",
          craftCount: 15,
          materials: [
            {
              id: "alchemy-mat-golden-sansam",
              name: "Golden Sansam",
              quantity: 2,
              source: { type: "farming", name: "Herbalism" },
            },
            {
              id: "alchemy-mat-mountain-silversage-2",
              name: "Mountain Silversage",
              quantity: 1,
              source: { type: "farming", name: "Herbalism" },
            },
            {
              id: "alchemy-mat-crystal-vial-4",
              name: "Crystal Vial",
              quantity: 1,
              source: { type: "npc", name: "Alchemy Supplier" },
            },
          ],
        },
      ],
    },
    {
      id: "alchemy-range-300-315",
      skillStart: 300,
      skillEnd: 315,
      recipes: [
        {
          id: "alchemy-volatile-healing-potion",
          name: "Volatile Healing Potion",
          craftCount: 15,
          materials: [
            {
              id: "alchemy-mat-golden-sansam-2",
              name: "Golden Sansam",
              quantity: 1,
              source: { type: "farming", name: "Herbalism" },
            },
            {
              id: "alchemy-mat-felweed",
              name: "Felweed",
              quantity: 1,
              source: { type: "farming", name: "Herbalism" },
            },
            {
              id: "alchemy-mat-imbued-vial",
              name: "Imbued Vial",
              quantity: 1,
              source: { type: "npc", name: "Alchemy Supplier" },
            },
          ],
        },
      ],
    },
    {
      id: "alchemy-range-315-325",
      skillStart: 315,
      skillEnd: 325,
      recipes: [
        {
          id: "alchemy-elixir-of-healing-power",
          name: "Elixir of Healing Power",
          craftCount: 10,
          materials: [
            {
              id: "alchemy-mat-golden-sansam-3",
              name: "Golden Sansam",
              quantity: 1,
              source: { type: "farming", name: "Herbalism" },
            },
            {
              id: "alchemy-mat-dreaming-glory",
              name: "Dreaming Glory",
              quantity: 1,
              source: { type: "farming", name: "Herbalism" },
            },
            {
              id: "alchemy-mat-imbued-vial-2",
              name: "Imbued Vial",
              quantity: 1,
              source: { type: "npc", name: "Alchemy Supplier" },
            },
          ],
        },
      ],
    },
    {
      id: "alchemy-range-325-340",
      skillStart: 325,
      skillEnd: 340,
      recipes: [
        {
          id: "alchemy-super-mana-potion",
          name: "Super Mana Potion",
          craftCount: 15,
          materials: [
            {
              id: "alchemy-mat-dreaming-glory-2",
              name: "Dreaming Glory",
              quantity: 2,
              source: { type: "farming", name: "Herbalism" },
            },
            {
              id: "alchemy-mat-felweed-2",
              name: "Felweed",
              quantity: 2,
              source: { type: "farming", name: "Herbalism" },
            },
            {
              id: "alchemy-mat-imbued-vial-3",
              name: "Imbued Vial",
              quantity: 1,
              source: { type: "npc", name: "Alchemy Supplier" },
            },
          ],
        },
      ],
    },
    {
      id: "alchemy-range-340-350",
      skillStart: 340,
      skillEnd: 350,
      recipes: [
        {
          id: "alchemy-super-healing-potion",
          name: "Super Healing Potion",
          craftCount: 10,
          materials: [
            {
              id: "alchemy-mat-netherbloom",
              name: "Netherbloom",
              quantity: 2,
              source: { type: "farming", name: "Herbalism" },
            },
            {
              id: "alchemy-mat-felweed-3",
              name: "Felweed",
              quantity: 2,
              source: { type: "farming", name: "Herbalism" },
            },
            {
              id: "alchemy-mat-imbued-vial-4",
              name: "Imbued Vial",
              quantity: 1,
              source: { type: "npc", name: "Alchemy Supplier" },
            },
          ],
        },
      ],
    },
    {
      id: "alchemy-range-350-365",
      skillStart: 350,
      skillEnd: 365,
      recipes: [
        {
          id: "alchemy-major-dreamless-sleep-potion",
          name: "Major Dreamless Sleep Potion",
          craftCount: 15,
          materials: [
            {
              id: "alchemy-mat-dreaming-glory-3",
              name: "Dreaming Glory",
              quantity: 1,
              source: { type: "farming", name: "Herbalism" },
            },
            {
              id: "alchemy-mat-nightmare-vine",
              name: "Nightmare Vine",
              quantity: 1,
              source: { type: "farming", name: "Herbalism" },
            },
            {
              id: "alchemy-mat-imbued-vial-5",
              name: "Imbued Vial",
              quantity: 1,
              source: { type: "npc", name: "Alchemy Supplier" },
            },
          ],
        },
      ],
    },
    {
      id: "alchemy-range-365-375",
      skillStart: 365,
      skillEnd: 375,
      recipes: [
        {
          id: "alchemy-transmute-earthstorm-diamond",
          name: "Transmute: Earthstorm Diamond",
          craftCount: 10,
          vendorUrl: "https://www.wowhead.com/tbc/npc=21432/skreah",
          materials: [
            {
              id: "alchemy-mat-deep-peridot",
              name: "Deep Peridot",
              quantity: 3,
              source: {
                type: "farming",
                name: "Jewelcrafting Prospecting / Mining",
              },
            },
            {
              id: "alchemy-mat-shadow-draenite",
              name: "Shadow Draenite",
              quantity: 3,
              source: {
                type: "farming",
                name: "Jewelcrafting Prospecting / Mining",
              },
            },
            {
              id: "alchemy-mat-primal-earth",
              name: "Primal Earth",
              quantity: 1,
              source: { type: "farming", name: "Mining / Mob drops" },
            },
          ],
        },
      ],
    },
  ],
};
