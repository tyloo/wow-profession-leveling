import type { ProfessionData } from "@/lib/types";

export const tailoringData: ProfessionData = {
  meta: {
    slug: "tailoring",
    name: "Tailoring",
    icon: "🧵",
    color: "#9B59B6",
  },
  ranges: [
    {
      id: "tl-range-1-45",
      skillStart: 1,
      skillEnd: 45,
      recipes: [
        {
          id: "tl-bolt-of-linen-cloth",
          name: "Bolt of Linen Cloth",
          craftCount: 45,
          materials: [
            {
              id: "tl-mat-linen-cloth",
              name: "Linen Cloth",
              quantity: 2,
              source: { type: "farming", name: "Cloth drops" },
            },
          ],
        },
      ],
    },
    {
      id: "tl-range-45-60",
      skillStart: 45,
      skillEnd: 60,
      recipes: [
        {
          id: "tl-linen-bag",
          name: "Linen Bag",
          craftCount: 15,
          materials: [
            {
              id: "tl-mat-bolt-of-linen-cloth",
              name: "Bolt of Linen Cloth",
              quantity: 3,
              source: { type: "farming", name: "Self-crafted" },
            },
            {
              id: "tl-mat-coarse-thread",
              name: "Coarse Thread",
              quantity: 3,
              source: { type: "npc", name: "Trade Goods Vendor" },
            },
          ],
        },
      ],
    },
    {
      id: "tl-range-60-75",
      skillStart: 60,
      skillEnd: 75,
      recipes: [
        {
          id: "tl-heavy-linen-gloves",
          name: "Heavy Linen Gloves",
          craftCount: 15,
          materials: [
            {
              id: "tl-mat-bolt-of-linen-cloth-2",
              name: "Bolt of Linen Cloth",
              quantity: 2,
              source: { type: "farming", name: "Self-crafted" },
            },
            {
              id: "tl-mat-coarse-thread-2",
              name: "Coarse Thread",
              quantity: 1,
              source: { type: "npc", name: "Trade Goods Vendor" },
            },
          ],
        },
      ],
    },
    {
      id: "tl-range-75-100",
      skillStart: 75,
      skillEnd: 100,
      recipes: [
        {
          id: "tl-bolt-of-woolen-cloth",
          name: "Bolt of Woolen Cloth",
          craftCount: 25,
          materials: [
            {
              id: "tl-mat-wool-cloth",
              name: "Wool Cloth",
              quantity: 3,
              source: { type: "farming", name: "Cloth drops" },
            },
          ],
        },
      ],
    },
    {
      id: "tl-range-100-110",
      skillStart: 100,
      skillEnd: 110,
      recipes: [
        {
          id: "tl-gray-woolen-shirt",
          name: "Gray Woolen Shirt",
          craftCount: 10,
          materials: [
            {
              id: "tl-mat-bolt-of-woolen-cloth",
              name: "Bolt of Woolen Cloth",
              quantity: 2,
              source: { type: "farming", name: "Self-crafted" },
            },
            {
              id: "tl-mat-fine-thread",
              name: "Fine Thread",
              quantity: 1,
              source: { type: "npc", name: "Trade Goods Vendor" },
            },
            {
              id: "tl-mat-gray-dye",
              name: "Gray Dye",
              quantity: 1,
              source: { type: "npc", name: "Trade Goods Vendor" },
            },
          ],
        },
      ],
    },
    {
      id: "tl-range-110-125",
      skillStart: 110,
      skillEnd: 125,
      recipes: [
        {
          id: "tl-double-stitched-woolen-shoulders",
          name: "Double-stitched Woolen Shoulders",
          craftCount: 15,
          materials: [
            {
              id: "tl-mat-bolt-of-woolen-cloth-2",
              name: "Bolt of Woolen Cloth",
              quantity: 3,
              source: { type: "farming", name: "Self-crafted" },
            },
            {
              id: "tl-mat-fine-thread-2",
              name: "Fine Thread",
              quantity: 2,
              source: { type: "npc", name: "Trade Goods Vendor" },
            },
          ],
        },
      ],
    },
    {
      id: "tl-range-125-145",
      skillStart: 125,
      skillEnd: 145,
      recipes: [
        {
          id: "tl-bolt-of-silk-cloth",
          name: "Bolt of Silk Cloth",
          craftCount: 20,
          materials: [
            {
              id: "tl-mat-silk-cloth",
              name: "Silk Cloth",
              quantity: 4,
              source: { type: "farming", name: "Cloth drops" },
            },
          ],
        },
      ],
    },
    {
      id: "tl-range-145-160",
      skillStart: 145,
      skillEnd: 160,
      recipes: [
        {
          id: "tl-azure-silk-hood",
          name: "Azure Silk Hood",
          craftCount: 15,
          materials: [
            {
              id: "tl-mat-bolt-of-silk-cloth",
              name: "Bolt of Silk Cloth",
              quantity: 2,
              source: { type: "farming", name: "Self-crafted" },
            },
            {
              id: "tl-mat-blue-dye",
              name: "Blue Dye",
              quantity: 1,
              source: { type: "npc", name: "Trade Goods Vendor" },
            },
            {
              id: "tl-mat-fine-thread-3",
              name: "Fine Thread",
              quantity: 1,
              source: { type: "npc", name: "Trade Goods Vendor" },
            },
          ],
        },
      ],
    },
    {
      id: "tl-range-160-175",
      skillStart: 160,
      skillEnd: 175,
      recipes: [
        {
          id: "tl-silk-headband",
          name: "Silk Headband",
          craftCount: 15,
          materials: [
            {
              id: "tl-mat-bolt-of-silk-cloth-2",
              name: "Bolt of Silk Cloth",
              quantity: 3,
              source: { type: "farming", name: "Self-crafted" },
            },
            {
              id: "tl-mat-fine-thread-4",
              name: "Fine Thread",
              quantity: 2,
              source: { type: "npc", name: "Trade Goods Vendor" },
            },
          ],
        },
      ],
    },
    {
      id: "tl-range-175-185",
      skillStart: 175,
      skillEnd: 185,
      recipes: [
        {
          id: "tl-bolt-of-mageweave",
          name: "Bolt of Mageweave",
          craftCount: 10,
          materials: [
            {
              id: "tl-mat-mageweave-cloth",
              name: "Mageweave Cloth",
              quantity: 5,
              source: { type: "farming", name: "Cloth drops" },
            },
          ],
        },
      ],
    },
    {
      id: "tl-range-185-205",
      skillStart: 185,
      skillEnd: 205,
      recipes: [
        {
          id: "tl-crimson-silk-vest",
          name: "Crimson Silk Vest",
          craftCount: 20,
          materials: [
            {
              id: "tl-mat-bolt-of-silk-cloth-3",
              name: "Bolt of Silk Cloth",
              quantity: 4,
              source: { type: "farming", name: "Self-crafted" },
            },
            {
              id: "tl-mat-fine-thread-5",
              name: "Fine Thread",
              quantity: 2,
              source: { type: "npc", name: "Trade Goods Vendor" },
            },
            {
              id: "tl-mat-red-dye",
              name: "Red Dye",
              quantity: 2,
              source: { type: "npc", name: "Trade Goods Vendor" },
            },
          ],
        },
      ],
    },
    {
      id: "tl-range-205-215",
      skillStart: 205,
      skillEnd: 215,
      recipes: [
        {
          id: "tl-bolt-of-mageweave-2",
          name: "Bolt of Mageweave",
          craftCount: 10,
          materials: [
            {
              id: "tl-mat-mageweave-cloth-2",
              name: "Mageweave Cloth",
              quantity: 5,
              source: { type: "farming", name: "Cloth drops" },
            },
          ],
        },
      ],
    },
    {
      id: "tl-range-215-230",
      skillStart: 215,
      skillEnd: 230,
      recipes: [
        {
          id: "tl-black-mageweave-leggings",
          name: "Black Mageweave Leggings",
          craftCount: 15,
          materials: [
            {
              id: "tl-mat-bolt-of-mageweave",
              name: "Bolt of Mageweave",
              quantity: 3,
              source: { type: "farming", name: "Self-crafted" },
            },
            {
              id: "tl-mat-silken-thread",
              name: "Silken Thread",
              quantity: 2,
              source: { type: "npc", name: "Trade Goods Vendor" },
            },
          ],
        },
      ],
    },
    {
      id: "tl-range-230-250",
      skillStart: 230,
      skillEnd: 250,
      recipes: [
        {
          id: "tl-black-mageweave-gloves",
          name: "Black Mageweave Gloves",
          craftCount: 20,
          materials: [
            {
              id: "tl-mat-bolt-of-mageweave-2",
              name: "Bolt of Mageweave",
              quantity: 2,
              source: { type: "farming", name: "Self-crafted" },
            },
            {
              id: "tl-mat-heavy-silken-thread",
              name: "Heavy Silken Thread",
              quantity: 2,
              source: { type: "npc", name: "Trade Goods Vendor" },
            },
          ],
        },
      ],
    },
    {
      id: "tl-range-250-260",
      skillStart: 250,
      skillEnd: 260,
      recipes: [
        {
          id: "tl-bolt-of-runecloth",
          name: "Bolt of Runecloth",
          craftCount: 10,
          materials: [
            {
              id: "tl-mat-runecloth",
              name: "Runecloth",
              quantity: 5,
              source: { type: "farming", name: "Cloth drops" },
            },
          ],
        },
      ],
    },
    {
      id: "tl-range-260-280",
      skillStart: 260,
      skillEnd: 280,
      recipes: [
        {
          id: "tl-runecloth-belt",
          name: "Runecloth Belt",
          craftCount: 20,
          materials: [
            {
              id: "tl-mat-bolt-of-runecloth",
              name: "Bolt of Runecloth",
              quantity: 3,
              source: { type: "farming", name: "Self-crafted" },
            },
            {
              id: "tl-mat-rune-thread",
              name: "Rune Thread",
              quantity: 1,
              source: { type: "npc", name: "Trade Goods Vendor" },
            },
          ],
        },
      ],
    },
    {
      id: "tl-range-280-300",
      skillStart: 280,
      skillEnd: 300,
      recipes: [
        {
          id: "tl-runecloth-gloves",
          name: "Runecloth Gloves",
          craftCount: 20,
          materials: [
            {
              id: "tl-mat-bolt-of-runecloth-2",
              name: "Bolt of Runecloth",
              quantity: 5,
              source: { type: "farming", name: "Self-crafted" },
            },
            {
              id: "tl-mat-rune-thread-2",
              name: "Rune Thread",
              quantity: 1,
              source: { type: "npc", name: "Trade Goods Vendor" },
            },
            {
              id: "tl-mat-rugged-leather",
              name: "Rugged Leather",
              quantity: 2,
              source: { type: "farming", name: "Skinning" },
            },
          ],
        },
      ],
    },
    {
      id: "tl-range-300-325",
      skillStart: 300,
      skillEnd: 325,
      recipes: [
        {
          id: "tl-bolt-of-netherweave",
          name: "Bolt of Netherweave",
          craftCount: 25,
          materials: [
            {
              id: "tl-mat-netherweave-cloth",
              name: "Netherweave Cloth",
              quantity: 6,
              source: { type: "farming", name: "Cloth drops" },
            },
          ],
        },
      ],
    },
    {
      id: "tl-range-325-340",
      skillStart: 325,
      skillEnd: 340,
      recipes: [
        {
          id: "tl-netherweave-tunic",
          name: "Netherweave Tunic",
          craftCount: 15,
          materials: [
            {
              id: "tl-mat-bolt-of-netherweave",
              name: "Bolt of Netherweave",
              quantity: 8,
              source: { type: "farming", name: "Self-crafted" },
            },
            {
              id: "tl-mat-rune-thread-3",
              name: "Rune Thread",
              quantity: 2,
              source: { type: "npc", name: "Trade Goods Vendor" },
            },
          ],
        },
      ],
    },
    {
      id: "tl-range-340-350",
      skillStart: 340,
      skillEnd: 350,
      recipes: [
        {
          id: "tl-bolt-of-imbued-netherweave",
          name: "Bolt of Imbued Netherweave",
          craftCount: 10,
          materials: [
            {
              id: "tl-mat-bolt-of-netherweave-2",
              name: "Bolt of Netherweave",
              quantity: 3,
              source: { type: "farming", name: "Self-crafted" },
            },
            {
              id: "tl-mat-arcane-dust",
              name: "Arcane Dust",
              quantity: 2,
              source: { type: "farming", name: "Disenchanting" },
            },
          ],
        },
      ],
    },
    {
      id: "tl-range-350-360",
      skillStart: 350,
      skillEnd: 360,
      recipes: [
        {
          id: "tl-netherweave-robe",
          name: "Netherweave Robe",
          craftCount: 10,
          materials: [
            {
              id: "tl-mat-bolt-of-netherweave-3",
              name: "Bolt of Netherweave",
              quantity: 10,
              source: { type: "farming", name: "Self-crafted" },
            },
            {
              id: "tl-mat-rune-thread-4",
              name: "Rune Thread",
              quantity: 2,
              source: { type: "npc", name: "Trade Goods Vendor" },
            },
          ],
        },
      ],
    },
    {
      id: "tl-range-360-375",
      skillStart: 360,
      skillEnd: 375,
      recipes: [
        {
          id: "tl-imbued-netherweave-tunic",
          name: "Imbued Netherweave Tunic",
          craftCount: 15,
          materials: [
            {
              id: "tl-mat-bolt-of-imbued-netherweave",
              name: "Bolt of Imbued Netherweave",
              quantity: 5,
              source: { type: "farming", name: "Self-crafted" },
            },
            {
              id: "tl-mat-netherweb-spider-silk",
              name: "Netherweb Spider Silk",
              quantity: 2,
              source: {
                type: "farming",
                name: "Netherweb Spider in Terokkar Forest",
              },
            },
            {
              id: "tl-mat-rune-thread-5",
              name: "Rune Thread",
              quantity: 1,
              source: { type: "npc", name: "Trade Goods Vendor" },
            },
          ],
        },
      ],
    },
  ],
};
