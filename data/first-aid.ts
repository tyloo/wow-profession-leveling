import type { ProfessionData } from "@/lib/types";

export const firstAidData: ProfessionData = {
  meta: {
    slug: "first-aid",
    name: "First Aid",
    icon: "🩹",
    color: "#E06666",
  },
  ranges: [
    {
      id: "fa-range-1-40",
      skillStart: 1,
      skillEnd: 40,
      recipes: [
        {
          id: "fa-linen-bandage",
          name: "Linen Bandage",
          craftCount: 40,
          materials: [
            {
              id: "fa-mat-linen-cloth",
              name: "Linen Cloth",
              quantity: 1,
              source: { type: "farming", name: "Cloth drops" },
            },
          ],
        },
      ],
    },
    {
      id: "fa-range-40-80",
      skillStart: 40,
      skillEnd: 80,
      recipes: [
        {
          id: "fa-heavy-linen-bandage",
          name: "Heavy Linen Bandage",
          craftCount: 40,
          materials: [
            {
              id: "fa-mat-linen-cloth-2",
              name: "Linen Cloth",
              quantity: 2,
              source: { type: "farming", name: "Cloth drops" },
            },
          ],
        },
      ],
    },
    {
      id: "fa-range-80-115",
      skillStart: 80,
      skillEnd: 115,
      recipes: [
        {
          id: "fa-wool-bandage",
          name: "Wool Bandage",
          craftCount: 35,
          materials: [
            {
              id: "fa-mat-wool-cloth",
              name: "Wool Cloth",
              quantity: 1,
              source: { type: "farming", name: "Cloth drops" },
            },
          ],
        },
      ],
    },
    {
      id: "fa-range-115-150",
      skillStart: 115,
      skillEnd: 150,
      recipes: [
        {
          id: "fa-heavy-wool-bandage",
          name: "Heavy Wool Bandage",
          craftCount: 35,
          materials: [
            {
              id: "fa-mat-wool-cloth-2",
              name: "Wool Cloth",
              quantity: 2,
              source: { type: "farming", name: "Cloth drops" },
            },
          ],
        },
      ],
    },
    {
      id: "fa-range-150-180",
      skillStart: 150,
      skillEnd: 180,
      recipes: [
        {
          id: "fa-silk-bandage",
          name: "Silk Bandage",
          craftCount: 30,
          materials: [
            {
              id: "fa-mat-silk-cloth",
              name: "Silk Cloth",
              quantity: 1,
              source: { type: "farming", name: "Cloth drops" },
            },
          ],
        },
      ],
    },
    {
      id: "fa-range-180-210",
      skillStart: 180,
      skillEnd: 210,
      recipes: [
        {
          id: "fa-heavy-silk-bandage",
          name: "Heavy Silk Bandage",
          craftCount: 30,
          materials: [
            {
              id: "fa-mat-silk-cloth-2",
              name: "Silk Cloth",
              quantity: 2,
              source: { type: "farming", name: "Cloth drops" },
            },
          ],
        },
      ],
    },
    {
      id: "fa-range-210-240",
      skillStart: 210,
      skillEnd: 240,
      recipes: [
        {
          id: "fa-mageweave-bandage",
          name: "Mageweave Bandage",
          craftCount: 30,
          materials: [
            {
              id: "fa-mat-mageweave-cloth",
              name: "Mageweave Cloth",
              quantity: 1,
              source: { type: "farming", name: "Cloth drops" },
            },
          ],
        },
      ],
    },
    {
      id: "fa-range-240-260",
      skillStart: 240,
      skillEnd: 260,
      recipes: [
        {
          id: "fa-heavy-mageweave-bandage",
          name: "Heavy Mageweave Bandage",
          craftCount: 20,
          materials: [
            {
              id: "fa-mat-mageweave-cloth-2",
              name: "Mageweave Cloth",
              quantity: 2,
              source: { type: "farming", name: "Cloth drops" },
            },
          ],
        },
      ],
    },
    {
      id: "fa-range-260-290",
      skillStart: 260,
      skillEnd: 290,
      recipes: [
        {
          id: "fa-runecloth-bandage",
          name: "Runecloth Bandage",
          craftCount: 30,
          materials: [
            {
              id: "fa-mat-runecloth",
              name: "Runecloth",
              quantity: 1,
              source: { type: "farming", name: "Cloth drops" },
            },
          ],
        },
      ],
    },
    {
      id: "fa-range-290-300",
      skillStart: 290,
      skillEnd: 300,
      recipes: [
        {
          id: "fa-heavy-runecloth-bandage",
          name: "Heavy Runecloth Bandage",
          craftCount: 10,
          materials: [
            {
              id: "fa-mat-runecloth-2",
              name: "Runecloth",
              quantity: 2,
              source: { type: "farming", name: "Cloth drops" },
            },
          ],
        },
      ],
    },
    {
      id: "fa-range-300-330",
      skillStart: 300,
      skillEnd: 330,
      recipes: [
        {
          id: "fa-netherweave-bandage",
          name: "Netherweave Bandage",
          craftCount: 30,
          materials: [
            {
              id: "fa-mat-netherweave-cloth",
              name: "Netherweave Cloth",
              quantity: 1,
              source: { type: "farming", name: "Cloth drops" },
            },
          ],
        },
      ],
    },
    {
      id: "fa-range-330-375",
      skillStart: 330,
      skillEnd: 375,
      recipes: [
        {
          id: "fa-heavy-netherweave-bandage",
          name: "Heavy Netherweave Bandage",
          craftCount: 45,
          materials: [
            {
              id: "fa-mat-netherweave-cloth-2",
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
