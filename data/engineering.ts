import type { ProfessionData } from "@/lib/types";

export const engineeringData: ProfessionData = {
  meta: {
    slug: "engineering",
    name: "Engineering",
    icon: "⚙️",
    color: "#D4A54E",
  },
  ranges: [
    {
      id: "eng-range-1-30",
      skillStart: 1,
      skillEnd: 30,
      recipes: [
        {
          id: "eng-rough-blasting-powder",
          name: "Rough Blasting Powder",
          craftCount: 30,
          materials: [
            {
              id: "eng-mat-rough-stone",
              name: "Rough Stone",
              quantity: 2,
              source: { type: "farming", name: "Mining" },
            },
          ],
        },
      ],
    },
    {
      id: "eng-range-30-50",
      skillStart: 30,
      skillEnd: 50,
      recipes: [
        {
          id: "eng-handful-of-copper-bolts",
          name: "Handful of Copper Bolts",
          craftCount: 20,
          materials: [
            {
              id: "eng-mat-copper-bar",
              name: "Copper Bar",
              quantity: 1,
              source: { type: "farming", name: "Mining / Smelting" },
            },
          ],
        },
      ],
    },
    {
      id: "eng-range-50-51",
      skillStart: 50,
      skillEnd: 51,
      recipes: [
        {
          id: "eng-arclight-spanner",
          name: "Arclight Spanner",
          craftCount: 1,
          materials: [
            {
              id: "eng-mat-copper-bar-2",
              name: "Copper Bar",
              quantity: 6,
              source: { type: "farming", name: "Mining / Smelting" },
            },
          ],
        },
      ],
    },
    {
      id: "eng-range-51-75",
      skillStart: 51,
      skillEnd: 75,
      recipes: [
        {
          id: "eng-copper-tube",
          name: "Copper Tube",
          craftCount: 24,
          materials: [
            {
              id: "eng-mat-copper-bar-3",
              name: "Copper Bar",
              quantity: 2,
              source: { type: "farming", name: "Mining / Smelting" },
            },
            {
              id: "eng-mat-weak-flux",
              name: "Weak Flux",
              quantity: 1,
              source: { type: "npc", name: "Trade Goods Vendor" },
            },
          ],
        },
      ],
    },
    {
      id: "eng-range-75-90",
      skillStart: 75,
      skillEnd: 90,
      recipes: [
        {
          id: "eng-coarse-blasting-powder",
          name: "Coarse Blasting Powder",
          craftCount: 15,
          materials: [
            {
              id: "eng-mat-coarse-stone",
              name: "Coarse Stone",
              quantity: 2,
              source: { type: "farming", name: "Mining" },
            },
          ],
        },
      ],
    },
    {
      id: "eng-range-90-100",
      skillStart: 90,
      skillEnd: 100,
      recipes: [
        {
          id: "eng-silver-contact",
          name: "Silver Contact",
          craftCount: 10,
          materials: [
            {
              id: "eng-mat-silver-bar",
              name: "Silver Bar",
              quantity: 1,
              source: { type: "farming", name: "Mining / Smelting" },
            },
          ],
        },
      ],
    },
    {
      id: "eng-range-100-120",
      skillStart: 100,
      skillEnd: 120,
      recipes: [
        {
          id: "eng-bronze-tube",
          name: "Bronze Tube",
          craftCount: 20,
          materials: [
            {
              id: "eng-mat-bronze-bar",
              name: "Bronze Bar",
              quantity: 2,
              source: { type: "farming", name: "Mining / Smelting" },
            },
            {
              id: "eng-mat-weak-flux-2",
              name: "Weak Flux",
              quantity: 1,
              source: { type: "npc", name: "Trade Goods Vendor" },
            },
          ],
        },
      ],
    },
    {
      id: "eng-range-120-150",
      skillStart: 120,
      skillEnd: 150,
      recipes: [
        {
          id: "eng-heavy-blasting-powder",
          name: "Heavy Blasting Powder",
          craftCount: 30,
          materials: [
            {
              id: "eng-mat-heavy-stone",
              name: "Heavy Stone",
              quantity: 2,
              source: { type: "farming", name: "Mining" },
            },
          ],
        },
      ],
    },
    {
      id: "eng-range-150-160",
      skillStart: 150,
      skillEnd: 160,
      recipes: [
        {
          id: "eng-whirring-bronze-gizmo",
          name: "Whirring Bronze Gizmo",
          craftCount: 10,
          materials: [
            {
              id: "eng-mat-bronze-bar-2",
              name: "Bronze Bar",
              quantity: 2,
              source: { type: "farming", name: "Mining / Smelting" },
            },
            {
              id: "eng-mat-wool-cloth",
              name: "Wool Cloth",
              quantity: 1,
              source: { type: "farming", name: "Cloth drops" },
            },
          ],
        },
      ],
    },
    {
      id: "eng-range-160-175",
      skillStart: 160,
      skillEnd: 175,
      recipes: [
        {
          id: "eng-bronze-framework",
          name: "Bronze Framework",
          craftCount: 15,
          materials: [
            {
              id: "eng-mat-bronze-bar-3",
              name: "Bronze Bar",
              quantity: 2,
              source: { type: "farming", name: "Mining / Smelting" },
            },
            {
              id: "eng-mat-medium-leather",
              name: "Medium Leather",
              quantity: 1,
              source: { type: "farming", name: "Skinning" },
            },
            {
              id: "eng-mat-wool-cloth-2",
              name: "Wool Cloth",
              quantity: 1,
              source: { type: "farming", name: "Cloth drops" },
            },
          ],
        },
      ],
    },
    {
      id: "eng-range-175-195",
      skillStart: 175,
      skillEnd: 195,
      recipes: [
        {
          id: "eng-solid-blasting-powder",
          name: "Solid Blasting Powder",
          craftCount: 20,
          materials: [
            {
              id: "eng-mat-solid-stone",
              name: "Solid Stone",
              quantity: 2,
              source: { type: "farming", name: "Mining" },
            },
          ],
        },
      ],
    },
    {
      id: "eng-range-195-200",
      skillStart: 195,
      skillEnd: 200,
      recipes: [
        {
          id: "eng-mithril-tube",
          name: "Mithril Tube",
          craftCount: 5,
          materials: [
            {
              id: "eng-mat-mithril-bar",
              name: "Mithril Bar",
              quantity: 3,
              source: { type: "farming", name: "Mining / Smelting" },
            },
          ],
        },
      ],
    },
    {
      id: "eng-range-200-216",
      skillStart: 200,
      skillEnd: 216,
      recipes: [
        {
          id: "eng-unstable-trigger",
          name: "Unstable Trigger",
          craftCount: 16,
          materials: [
            {
              id: "eng-mat-mithril-bar-2",
              name: "Mithril Bar",
              quantity: 1,
              source: { type: "farming", name: "Mining / Smelting" },
            },
            {
              id: "eng-mat-mageweave-cloth",
              name: "Mageweave Cloth",
              quantity: 1,
              source: { type: "farming", name: "Cloth drops" },
            },
            {
              id: "eng-mat-solid-blasting-powder",
              name: "Solid Blasting Powder",
              quantity: 1,
              source: { type: "farming", name: "Mining" },
            },
          ],
        },
      ],
    },
    {
      id: "eng-range-216-238",
      skillStart: 216,
      skillEnd: 238,
      recipes: [
        {
          id: "eng-hi-impact-mithril-slugs",
          name: "Hi-Impact Mithril Slugs",
          craftCount: 22,
          materials: [
            {
              id: "eng-mat-mithril-bar-3",
              name: "Mithril Bar",
              quantity: 1,
              source: { type: "farming", name: "Mining / Smelting" },
            },
            {
              id: "eng-mat-solid-blasting-powder-2",
              name: "Solid Blasting Powder",
              quantity: 1,
              source: { type: "farming", name: "Mining" },
            },
          ],
        },
      ],
    },
    {
      id: "eng-range-238-250",
      skillStart: 238,
      skillEnd: 250,
      recipes: [
        {
          id: "eng-mithril-casing",
          name: "Mithril Casing",
          craftCount: 12,
          materials: [
            {
              id: "eng-mat-mithril-bar-4",
              name: "Mithril Bar",
              quantity: 3,
              source: { type: "farming", name: "Mining / Smelting" },
            },
          ],
        },
      ],
    },
    {
      id: "eng-range-250-260",
      skillStart: 250,
      skillEnd: 260,
      recipes: [
        {
          id: "eng-dense-blasting-powder",
          name: "Dense Blasting Powder",
          craftCount: 10,
          materials: [
            {
              id: "eng-mat-dense-stone",
              name: "Dense Stone",
              quantity: 2,
              source: { type: "farming", name: "Mining" },
            },
          ],
        },
      ],
    },
    {
      id: "eng-range-260-285",
      skillStart: 260,
      skillEnd: 285,
      recipes: [
        {
          id: "eng-thorium-widget",
          name: "Thorium Widget",
          craftCount: 25,
          materials: [
            {
              id: "eng-mat-thorium-bar",
              name: "Thorium Bar",
              quantity: 3,
              source: { type: "farming", name: "Mining / Smelting" },
            },
            {
              id: "eng-mat-runecloth",
              name: "Runecloth",
              quantity: 1,
              source: { type: "farming", name: "Cloth drops" },
            },
          ],
        },
      ],
    },
    {
      id: "eng-range-285-300",
      skillStart: 285,
      skillEnd: 300,
      recipes: [
        {
          id: "eng-thorium-tube",
          name: "Thorium Tube",
          craftCount: 15,
          materials: [
            {
              id: "eng-mat-thorium-bar-2",
              name: "Thorium Bar",
              quantity: 6,
              source: { type: "farming", name: "Mining / Smelting" },
            },
          ],
        },
      ],
    },
    {
      id: "eng-range-300-310",
      skillStart: 300,
      skillEnd: 310,
      recipes: [
        {
          id: "eng-handful-of-fel-iron-bolts",
          name: "Handful of Fel Iron Bolts",
          craftCount: 10,
          materials: [
            {
              id: "eng-mat-fel-iron-bar",
              name: "Fel Iron Bar",
              quantity: 1,
              source: { type: "farming", name: "Mining / Smelting" },
            },
          ],
        },
      ],
    },
    {
      id: "eng-range-310-320",
      skillStart: 310,
      skillEnd: 320,
      recipes: [
        {
          id: "eng-fel-iron-casing",
          name: "Fel Iron Casing",
          craftCount: 10,
          materials: [
            {
              id: "eng-mat-fel-iron-bar-2",
              name: "Fel Iron Bar",
              quantity: 3,
              source: { type: "farming", name: "Mining / Smelting" },
            },
          ],
        },
      ],
    },
    {
      id: "eng-range-320-335",
      skillStart: 320,
      skillEnd: 335,
      recipes: [
        {
          id: "eng-elemental-blasting-powder",
          name: "Elemental Blasting Powder",
          craftCount: 15,
          materials: [
            {
              id: "eng-mat-mote-of-fire",
              name: "Mote of Fire",
              quantity: 1,
              source: { type: "farming", name: "Outland elemental drops" },
            },
            {
              id: "eng-mat-mote-of-earth",
              name: "Mote of Earth",
              quantity: 1,
              source: { type: "farming", name: "Outland elemental drops" },
            },
          ],
        },
      ],
    },
    {
      id: "eng-range-335-350",
      skillStart: 335,
      skillEnd: 350,
      recipes: [
        {
          id: "eng-white-smoke-flare",
          name: "White Smoke Flare",
          craftCount: 15,
          materials: [
            {
              id: "eng-mat-elemental-blasting-powder",
              name: "Elemental Blasting Powder",
              quantity: 1,
              source: { type: "farming", name: "Outland elemental drops" },
            },
            {
              id: "eng-mat-netherweave-cloth",
              name: "Netherweave Cloth",
              quantity: 1,
              source: { type: "farming", name: "Cloth drops" },
            },
          ],
        },
      ],
    },
    {
      id: "eng-range-350-360",
      skillStart: 350,
      skillEnd: 360,
      recipes: [
        {
          id: "eng-felsteel-stabilizer",
          name: "Felsteel Stabilizer",
          craftCount: 10,
          materials: [
            {
              id: "eng-mat-felsteel-bar",
              name: "Felsteel Bar",
              quantity: 2,
              source: { type: "farming", name: "Mining / Smelting" },
            },
          ],
        },
      ],
    },
    {
      id: "eng-range-360-375",
      skillStart: 360,
      skillEnd: 375,
      recipes: [
        {
          id: "eng-khorium-power-core",
          name: "Khorium Power Core",
          craftCount: 15,
          materials: [
            {
              id: "eng-mat-khorium-bar",
              name: "Khorium Bar",
              quantity: 3,
              source: { type: "farming", name: "Mining / Smelting" },
            },
          ],
        },
      ],
    },
  ],
};
