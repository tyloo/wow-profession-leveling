import type { ProfessionData } from "@/lib/types";

export const leatherworkingData: ProfessionData = {
  meta: {
    slug: "leatherworking",
    name: "Leatherworking",
    icon: "🦴",
    color: "#8B6914",
  },
  ranges: [
    // ---------------------------------------------------------------------------
    // 1 - 20 : Light Armor Kit
    // ---------------------------------------------------------------------------
    {
      id: "lw-range-1-20",
      skillStart: 1,
      skillEnd: 20,
      recipes: [
        {
          id: "lw-light-armor-kit",
          name: "Light Armor Kit",
          craftCount: 20,
          materials: [
            {
              id: "lw-mat-light-leather-1",
              name: "Light Leather",
              quantity: 1,
              source: { type: "farming", name: "Skinning" },
            },
          ],
        },
      ],
    },

    // ---------------------------------------------------------------------------
    // 20 - 45 : Handstitched Leather Cloak
    // ---------------------------------------------------------------------------
    {
      id: "lw-range-20-45",
      skillStart: 20,
      skillEnd: 45,
      recipes: [
        {
          id: "lw-handstitched-leather-cloak",
          name: "Handstitched Leather Cloak",
          craftCount: 25,
          materials: [
            {
              id: "lw-mat-light-leather-2",
              name: "Light Leather",
              quantity: 2,
              source: { type: "farming", name: "Skinning" },
            },
            {
              id: "lw-mat-coarse-thread-1",
              name: "Coarse Thread",
              quantity: 1,
              source: { type: "npc", name: "Trade Goods Vendor" },
            },
          ],
        },
      ],
    },

    // ---------------------------------------------------------------------------
    // 45 - 55 : Embossed Leather Gloves
    // ---------------------------------------------------------------------------
    {
      id: "lw-range-45-55",
      skillStart: 45,
      skillEnd: 55,
      recipes: [
        {
          id: "lw-embossed-leather-gloves",
          name: "Embossed Leather Gloves",
          craftCount: 10,
          materials: [
            {
              id: "lw-mat-light-leather-3",
              name: "Light Leather",
              quantity: 3,
              source: { type: "farming", name: "Skinning" },
            },
            {
              id: "lw-mat-coarse-thread-2",
              name: "Coarse Thread",
              quantity: 2,
              source: { type: "npc", name: "Trade Goods Vendor" },
            },
          ],
        },
      ],
    },

    // ---------------------------------------------------------------------------
    // 55 - 85 : Fine Leather Belt
    // ---------------------------------------------------------------------------
    {
      id: "lw-range-55-85",
      skillStart: 55,
      skillEnd: 85,
      recipes: [
        {
          id: "lw-fine-leather-belt",
          name: "Fine Leather Belt",
          craftCount: 30,
          materials: [
            {
              id: "lw-mat-light-leather-4",
              name: "Light Leather",
              quantity: 6,
              source: { type: "farming", name: "Skinning" },
            },
            {
              id: "lw-mat-coarse-thread-3",
              name: "Coarse Thread",
              quantity: 2,
              source: { type: "npc", name: "Trade Goods Vendor" },
            },
          ],
        },
      ],
    },

    // ---------------------------------------------------------------------------
    // 85 - 100 : Cured Medium Hide
    // ---------------------------------------------------------------------------
    {
      id: "lw-range-85-100",
      skillStart: 85,
      skillEnd: 100,
      recipes: [
        {
          id: "lw-cured-medium-hide",
          name: "Cured Medium Hide",
          craftCount: 15,
          materials: [
            {
              id: "lw-mat-medium-hide",
              name: "Medium Hide",
              quantity: 1,
              source: { type: "farming", name: "Skinning" },
            },
            {
              id: "lw-mat-salt-1",
              name: "Salt",
              quantity: 1,
              source: { type: "npc", name: "Trade Goods Vendor" },
            },
          ],
        },
      ],
    },

    // ---------------------------------------------------------------------------
    // 100 - 130 : Dark Leather Belt
    // ---------------------------------------------------------------------------
    {
      id: "lw-range-100-130",
      skillStart: 100,
      skillEnd: 130,
      recipes: [
        {
          id: "lw-dark-leather-belt",
          name: "Dark Leather Belt",
          craftCount: 30,
          materials: [
            {
              id: "lw-mat-medium-leather-1",
              name: "Medium Leather",
              quantity: 6,
              source: { type: "farming", name: "Skinning" },
            },
            {
              id: "lw-mat-fine-thread-1",
              name: "Fine Thread",
              quantity: 2,
              source: { type: "npc", name: "Trade Goods Vendor" },
            },
          ],
        },
      ],
    },

    // ---------------------------------------------------------------------------
    // 130 - 150 : Hillman's Leather Gloves
    // ---------------------------------------------------------------------------
    {
      id: "lw-range-130-150",
      skillStart: 130,
      skillEnd: 150,
      recipes: [
        {
          id: "lw-hillmans-leather-gloves",
          name: "Hillman's Leather Gloves",
          craftCount: 20,
          materials: [
            {
              id: "lw-mat-medium-leather-2",
              name: "Medium Leather",
              quantity: 8,
              source: { type: "farming", name: "Skinning" },
            },
            {
              id: "lw-mat-fine-thread-2",
              name: "Fine Thread",
              quantity: 1,
              source: { type: "npc", name: "Trade Goods Vendor" },
            },
          ],
        },
      ],
    },

    // ---------------------------------------------------------------------------
    // 150 - 160 : Cured Heavy Hide
    // ---------------------------------------------------------------------------
    {
      id: "lw-range-150-160",
      skillStart: 150,
      skillEnd: 160,
      recipes: [
        {
          id: "lw-cured-heavy-hide",
          name: "Cured Heavy Hide",
          craftCount: 10,
          materials: [
            {
              id: "lw-mat-heavy-hide",
              name: "Heavy Hide",
              quantity: 1,
              source: { type: "farming", name: "Skinning" },
            },
            {
              id: "lw-mat-salt-2",
              name: "Salt",
              quantity: 3,
              source: { type: "npc", name: "Trade Goods Vendor" },
            },
          ],
        },
      ],
    },

    // ---------------------------------------------------------------------------
    // 160 - 180 : Heavy Armor Kit
    // ---------------------------------------------------------------------------
    {
      id: "lw-range-160-180",
      skillStart: 160,
      skillEnd: 180,
      recipes: [
        {
          id: "lw-heavy-armor-kit",
          name: "Heavy Armor Kit",
          craftCount: 20,
          materials: [
            {
              id: "lw-mat-heavy-leather-1",
              name: "Heavy Leather",
              quantity: 5,
              source: { type: "farming", name: "Skinning" },
            },
            {
              id: "lw-mat-salt-3",
              name: "Salt",
              quantity: 1,
              source: { type: "npc", name: "Trade Goods Vendor" },
            },
          ],
        },
      ],
    },

    // ---------------------------------------------------------------------------
    // 180 - 195 : Barbaric Shoulders
    // ---------------------------------------------------------------------------
    {
      id: "lw-range-180-195",
      skillStart: 180,
      skillEnd: 195,
      recipes: [
        {
          id: "lw-barbaric-shoulders",
          name: "Barbaric Shoulders",
          craftCount: 15,
          materials: [
            {
              id: "lw-mat-heavy-leather-2",
              name: "Heavy Leather",
              quantity: 8,
              source: { type: "farming", name: "Skinning" },
            },
            {
              id: "lw-mat-cured-heavy-hide-1",
              name: "Cured Heavy Hide",
              quantity: 1,
              source: { type: "farming", name: "Self-crafted" },
            },
            {
              id: "lw-mat-fine-thread-3",
              name: "Fine Thread",
              quantity: 2,
              source: { type: "npc", name: "Trade Goods Vendor" },
            },
          ],
        },
      ],
    },

    // ---------------------------------------------------------------------------
    // 195 - 210 : Guardian Gloves
    // ---------------------------------------------------------------------------
    {
      id: "lw-range-195-210",
      skillStart: 195,
      skillEnd: 210,
      recipes: [
        {
          id: "lw-guardian-gloves",
          name: "Guardian Gloves",
          craftCount: 15,
          materials: [
            {
              id: "lw-mat-heavy-leather-3",
              name: "Heavy Leather",
              quantity: 4,
              source: { type: "farming", name: "Skinning" },
            },
            {
              id: "lw-mat-cured-heavy-hide-2",
              name: "Cured Heavy Hide",
              quantity: 2,
              source: { type: "farming", name: "Self-crafted" },
            },
            {
              id: "lw-mat-silken-thread-1",
              name: "Silken Thread",
              quantity: 1,
              source: { type: "npc", name: "Trade Goods Vendor" },
            },
          ],
        },
      ],
    },

    // ---------------------------------------------------------------------------
    // 210 - 230 : Thick Armor Kit
    // ---------------------------------------------------------------------------
    {
      id: "lw-range-210-230",
      skillStart: 210,
      skillEnd: 230,
      recipes: [
        {
          id: "lw-thick-armor-kit",
          name: "Thick Armor Kit",
          craftCount: 20,
          materials: [
            {
              id: "lw-mat-thick-leather-1",
              name: "Thick Leather",
              quantity: 5,
              source: { type: "farming", name: "Skinning" },
            },
            {
              id: "lw-mat-silken-thread-2",
              name: "Silken Thread",
              quantity: 1,
              source: { type: "npc", name: "Trade Goods Vendor" },
            },
          ],
        },
      ],
    },

    // ---------------------------------------------------------------------------
    // 230 - 250 : Nightscape Headband
    // ---------------------------------------------------------------------------
    {
      id: "lw-range-230-250",
      skillStart: 230,
      skillEnd: 250,
      recipes: [
        {
          id: "lw-nightscape-headband",
          name: "Nightscape Headband",
          craftCount: 20,
          materials: [
            {
              id: "lw-mat-thick-leather-2",
              name: "Thick Leather",
              quantity: 5,
              source: { type: "farming", name: "Skinning" },
            },
            {
              id: "lw-mat-silken-thread-3",
              name: "Silken Thread",
              quantity: 2,
              source: { type: "npc", name: "Trade Goods Vendor" },
            },
          ],
        },
      ],
    },

    // ---------------------------------------------------------------------------
    // 250 - 260 : Rugged Armor Kit
    // ---------------------------------------------------------------------------
    {
      id: "lw-range-250-260",
      skillStart: 250,
      skillEnd: 260,
      recipes: [
        {
          id: "lw-rugged-armor-kit",
          name: "Rugged Armor Kit",
          craftCount: 10,
          materials: [
            {
              id: "lw-mat-rugged-leather-1",
              name: "Rugged Leather",
              quantity: 5,
              source: { type: "farming", name: "Skinning" },
            },
          ],
        },
      ],
    },

    // ---------------------------------------------------------------------------
    // 260 - 280 : Wicked Leather Bracers
    // ---------------------------------------------------------------------------
    {
      id: "lw-range-260-280",
      skillStart: 260,
      skillEnd: 280,
      recipes: [
        {
          id: "lw-wicked-leather-bracers",
          name: "Wicked Leather Bracers",
          craftCount: 20,
          materials: [
            {
              id: "lw-mat-rugged-leather-2",
              name: "Rugged Leather",
              quantity: 8,
              source: { type: "farming", name: "Skinning" },
            },
            {
              id: "lw-mat-black-dye-1",
              name: "Black Dye",
              quantity: 1,
              source: { type: "npc", name: "Trade Goods Vendor" },
            },
          ],
        },
      ],
    },

    // ---------------------------------------------------------------------------
    // 280 - 300 : Wicked Leather Headband
    // ---------------------------------------------------------------------------
    {
      id: "lw-range-280-300",
      skillStart: 280,
      skillEnd: 300,
      recipes: [
        {
          id: "lw-wicked-leather-headband",
          name: "Wicked Leather Headband",
          craftCount: 20,
          materials: [
            {
              id: "lw-mat-rugged-leather-3",
              name: "Rugged Leather",
              quantity: 12,
              source: { type: "farming", name: "Skinning" },
            },
            {
              id: "lw-mat-black-dye-2",
              name: "Black Dye",
              quantity: 1,
              source: { type: "npc", name: "Trade Goods Vendor" },
            },
            {
              id: "lw-mat-rune-thread-1",
              name: "Rune Thread",
              quantity: 1,
              source: { type: "npc", name: "Trade Goods Vendor" },
            },
          ],
        },
      ],
    },

    // ---------------------------------------------------------------------------
    // 300 - 310 : Knothide Armor Kit
    // ---------------------------------------------------------------------------
    {
      id: "lw-range-300-310",
      skillStart: 300,
      skillEnd: 310,
      recipes: [
        {
          id: "lw-knothide-armor-kit",
          name: "Knothide Armor Kit",
          craftCount: 10,
          materials: [
            {
              id: "lw-mat-knothide-leather-1",
              name: "Knothide Leather",
              quantity: 4,
              source: { type: "farming", name: "Skinning" },
            },
          ],
        },
      ],
    },

    // ---------------------------------------------------------------------------
    // 310 - 325 : Heavy Knothide Leather
    // ---------------------------------------------------------------------------
    {
      id: "lw-range-310-325",
      skillStart: 310,
      skillEnd: 325,
      recipes: [
        {
          id: "lw-heavy-knothide-leather",
          name: "Heavy Knothide Leather",
          craftCount: 15,
          materials: [
            {
              id: "lw-mat-knothide-leather-2",
              name: "Knothide Leather",
              quantity: 5,
              source: { type: "farming", name: "Skinning" },
            },
          ],
        },
      ],
    },

    // ---------------------------------------------------------------------------
    // 325 - 335 : Thick Draenic Vest
    // ---------------------------------------------------------------------------
    {
      id: "lw-range-325-335",
      skillStart: 325,
      skillEnd: 335,
      recipes: [
        {
          id: "lw-thick-draenic-vest",
          name: "Thick Draenic Vest",
          craftCount: 10,
          materials: [
            {
              id: "lw-mat-heavy-knothide-leather-1",
              name: "Heavy Knothide Leather",
              quantity: 3,
              source: {
                type: "farming",
                name: "Self-crafted from Knothide Leather",
              },
            },
            {
              id: "lw-mat-rune-thread-2",
              name: "Rune Thread",
              quantity: 1,
              source: { type: "npc", name: "Trade Goods Vendor" },
            },
          ],
        },
      ],
    },

    // ---------------------------------------------------------------------------
    // 335 - 340 : Scaled Draenic Boots
    // ---------------------------------------------------------------------------
    {
      id: "lw-range-335-340",
      skillStart: 335,
      skillEnd: 340,
      recipes: [
        {
          id: "lw-scaled-draenic-boots",
          name: "Scaled Draenic Boots",
          craftCount: 5,
          materials: [
            {
              id: "lw-mat-heavy-knothide-leather-2",
              name: "Heavy Knothide Leather",
              quantity: 4,
              source: {
                type: "farming",
                name: "Self-crafted from Knothide Leather",
              },
            },
            {
              id: "lw-mat-rune-thread-3",
              name: "Rune Thread",
              quantity: 2,
              source: { type: "npc", name: "Trade Goods Vendor" },
            },
          ],
        },
      ],
    },

    // ---------------------------------------------------------------------------
    // 340 - 350 : Thick Draenic Pants
    // ---------------------------------------------------------------------------
    {
      id: "lw-range-340-350",
      skillStart: 340,
      skillEnd: 350,
      recipes: [
        {
          id: "lw-thick-draenic-pants",
          name: "Thick Draenic Pants",
          craftCount: 10,
          materials: [
            {
              id: "lw-mat-heavy-knothide-leather-3",
              name: "Heavy Knothide Leather",
              quantity: 4,
              source: {
                type: "farming",
                name: "Self-crafted from Knothide Leather",
              },
            },
            {
              id: "lw-mat-rune-thread-4",
              name: "Rune Thread",
              quantity: 2,
              source: { type: "npc", name: "Trade Goods Vendor" },
            },
          ],
        },
      ],
    },

    // ---------------------------------------------------------------------------
    // 350 - 365 : Drums of Battle
    // ---------------------------------------------------------------------------
    {
      id: "lw-range-350-365",
      skillStart: 350,
      skillEnd: 365,
      recipes: [
        {
          id: "lw-drums-of-battle",
          name: "Drums of Battle",
          craftCount: 15,
          vendorUrl: undefined,
          materials: [
            {
              id: "lw-mat-heavy-knothide-leather-4",
              name: "Heavy Knothide Leather",
              quantity: 6,
              source: {
                type: "farming",
                name: "Self-crafted from Knothide Leather",
              },
            },
            {
              id: "lw-mat-primal-fire",
              name: "Primal Fire",
              quantity: 4,
              source: { type: "farming", name: "Outland elemental drops" },
            },
          ],
        },
      ],
    },

    // ---------------------------------------------------------------------------
    // 365 - 375 : Nethercobra Leg Armor
    // ---------------------------------------------------------------------------
    {
      id: "lw-range-365-375",
      skillStart: 365,
      skillEnd: 375,
      recipes: [
        {
          id: "lw-nethercobra-leg-armor",
          name: "Nethercobra Leg Armor",
          craftCount: 10,
          materials: [
            {
              id: "lw-mat-heavy-knothide-leather-5",
              name: "Heavy Knothide Leather",
              quantity: 4,
              source: {
                type: "farming",
                name: "Self-crafted from Knothide Leather",
              },
            },
            {
              id: "lw-mat-primal-nether",
              name: "Primal Nether",
              quantity: 1,
              source: { type: "farming", name: "Heroic dungeon drops" },
            },
            {
              id: "lw-mat-cobra-scales",
              name: "Cobra Scales",
              quantity: 2,
              source: {
                type: "farming",
                name: "Coilskar Cobra in Shadowmoon Valley",
              },
            },
          ],
        },
      ],
    },
  ],
};
