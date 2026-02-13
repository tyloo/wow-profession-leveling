import type { ProfessionData } from "@/lib/types";

export const cookingData: ProfessionData = {
  meta: {
    slug: "cooking",
    name: "Cooking",
    icon: "🍖",
    color: "#C7854C",
  },
  ranges: [
    {
      id: "cook-range-1-40",
      skillStart: 1,
      skillEnd: 40,
      recipes: [
        {
          id: "cook-charred-wolf-meat",
          name: "Charred Wolf Meat",
          craftCount: 40,
          materials: [
            {
              id: "cook-mat-stringy-wolf-meat",
              name: "Stringy Wolf Meat",
              quantity: 1,
              source: { type: "farming", name: "Mob drops" },
            },
          ],
        },
      ],
    },
    {
      id: "cook-range-40-80",
      skillStart: 40,
      skillEnd: 80,
      recipes: [
        {
          id: "cook-smoked-bear-meat",
          name: "Smoked Bear Meat",
          craftCount: 40,
          materials: [
            {
              id: "cook-mat-bear-meat",
              name: "Bear Meat",
              quantity: 1,
              source: { type: "farming", name: "Mob drops" },
            },
          ],
        },
      ],
    },
    {
      id: "cook-range-80-130",
      skillStart: 80,
      skillEnd: 130,
      recipes: [
        {
          id: "cook-boiled-clams",
          name: "Boiled Clams",
          craftCount: 50,
          materials: [
            {
              id: "cook-mat-clam-meat",
              name: "Clam Meat",
              quantity: 1,
              source: { type: "farming", name: "Clam drops" },
            },
            {
              id: "cook-mat-refreshing-spring-water",
              name: "Refreshing Spring Water",
              quantity: 1,
              source: { type: "npc", name: "Innkeeper / General Goods" },
            },
          ],
        },
      ],
    },
    {
      id: "cook-range-130-175",
      skillStart: 130,
      skillEnd: 175,
      recipes: [
        {
          id: "cook-curiously-tasty-omelet",
          name: "Curiously Tasty Omelet",
          craftCount: 45,
          materials: [
            {
              id: "cook-mat-raptor-egg",
              name: "Raptor Egg",
              quantity: 1,
              source: { type: "farming", name: "Mob drops" },
            },
            {
              id: "cook-mat-hot-spices",
              name: "Hot Spices",
              quantity: 1,
              source: { type: "npc", name: "Cooking Supplier" },
            },
          ],
        },
      ],
    },
    {
      id: "cook-range-175-215",
      skillStart: 175,
      skillEnd: 215,
      recipes: [
        {
          id: "cook-roast-raptor",
          name: "Roast Raptor",
          craftCount: 40,
          materials: [
            {
              id: "cook-mat-raptor-flesh",
              name: "Raptor Flesh",
              quantity: 1,
              source: { type: "farming", name: "Mob drops" },
            },
            {
              id: "cook-mat-hot-spices-2",
              name: "Hot Spices",
              quantity: 1,
              source: { type: "npc", name: "Cooking Supplier" },
            },
          ],
        },
      ],
    },
    {
      id: "cook-range-215-250",
      skillStart: 215,
      skillEnd: 250,
      recipes: [
        {
          id: "cook-monster-omelet",
          name: "Monster Omelet",
          craftCount: 35,
          materials: [
            {
              id: "cook-mat-giant-egg",
              name: "Giant Egg",
              quantity: 1,
              source: { type: "farming", name: "Mob drops" },
            },
            {
              id: "cook-mat-soothing-spices",
              name: "Soothing Spices",
              quantity: 1,
              source: { type: "npc", name: "Cooking Supplier" },
            },
          ],
        },
      ],
    },
    {
      id: "cook-range-250-285",
      skillStart: 250,
      skillEnd: 285,
      recipes: [
        {
          id: "cook-undermine-clam-chowder",
          name: "Undermine Clam Chowder",
          craftCount: 35,
          materials: [
            {
              id: "cook-mat-zesty-clam-meat",
              name: "Zesty Clam Meat",
              quantity: 2,
              source: { type: "farming", name: "Clam drops" },
            },
            {
              id: "cook-mat-hot-spices-3",
              name: "Hot Spices",
              quantity: 1,
              source: { type: "npc", name: "Cooking Supplier" },
            },
          ],
        },
      ],
    },
    {
      id: "cook-range-285-300",
      skillStart: 285,
      skillEnd: 300,
      recipes: [
        {
          id: "cook-smoked-desert-dumplings",
          name: "Smoked Desert Dumplings",
          craftCount: 15,
          materials: [
            {
              id: "cook-mat-sandworm-meat",
              name: "Sandworm Meat",
              quantity: 1,
              source: { type: "farming", name: "Mob drops" },
            },
            {
              id: "cook-mat-soothing-spices-2",
              name: "Soothing Spices",
              quantity: 1,
              source: { type: "npc", name: "Cooking Supplier" },
            },
          ],
        },
      ],
    },
    {
      id: "cook-range-300-325",
      skillStart: 300,
      skillEnd: 325,
      recipes: [
        {
          id: "cook-ravager-dog",
          name: "Ravager Dog",
          craftCount: 25,
          materials: [
            {
              id: "cook-mat-ravager-flesh",
              name: "Ravager Flesh",
              quantity: 1,
              source: { type: "farming", name: "Mob drops" },
            },
            {
              id: "cook-mat-mild-spices",
              name: "Mild Spices",
              quantity: 1,
              source: { type: "npc", name: "Cooking Supplier" },
            },
          ],
        },
      ],
    },
    {
      id: "cook-range-325-350",
      skillStart: 325,
      skillEnd: 350,
      recipes: [
        {
          id: "cook-talbuk-steak",
          name: "Talbuk Steak",
          craftCount: 25,
          materials: [
            {
              id: "cook-mat-talbuk-venison",
              name: "Talbuk Venison",
              quantity: 1,
              source: { type: "farming", name: "Mob drops" },
            },
          ],
        },
      ],
    },
    {
      id: "cook-range-350-375",
      skillStart: 350,
      skillEnd: 375,
      recipes: [
        {
          id: "cook-crunchy-serpent",
          name: "Crunchy Serpent",
          craftCount: 25,
          materials: [
            {
              id: "cook-mat-serpent-flesh",
              name: "Serpent Flesh",
              quantity: 1,
              source: { type: "farming", name: "Mob drops" },
            },
          ],
        },
      ],
    },
  ],
};
