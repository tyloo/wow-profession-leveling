# PRD: Burning Crusade Profession Leveling Guide

## Introduction

A clean, modern web application that helps World of Warcraft: The Burning Crusade players level their professions optimally. Users select a profession, input their current skill level, and immediately see the most efficient path to 375 — including which recipes to craft, how many of each, and a full shopping list of required materials. Progress is saved locally and can be tracked with checkboxes.

## Goals

- Support all Burning Crusade professions (Alchemy, Blacksmithing, Cooking, Enchanting, Engineering, First Aid, Jewelcrafting, Leatherworking, Tailoring)
- Show the optimized leveling path from any skill level (1–375) to max
- Display a clear, step-by-step recipe list with quantities and materials
- Provide both a "current step" material view and a full shopping list from current level to 375
- Persist skill level and recipe completion progress in local storage
- Deliver a polished, responsive UI with dark mode support

## User Stories

### US-001: Select a profession
**Description:** As a player, I want to select my profession from a list so that I see the relevant leveling guide.

**Acceptance Criteria:**
- [ ] All 9 BC professions are listed: Alchemy, Blacksmithing, Cooking, Enchanting, Engineering, First Aid, Jewelcrafting, Leatherworking, Tailoring
- [ ] Each profession displays its icon and name
- [ ] Selecting a profession navigates to or reveals the leveling guide for that profession
- [ ] The currently selected profession is visually highlighted
- [ ] npm run typecheck passes
- [ ] Verify in browser using dev-browser skill

### US-002: Set current skill level
**Description:** As a player, I want to set my current skill level so that the guide starts from where I am.

**Acceptance Criteria:**
- [ ] A number input field allows typing an exact skill level (1–375)
- [ ] A slider provides visual input for skill level
- [ ] Input and slider are synced — changing one updates the other
- [ ] A progress bar shows visual progress (e.g., "275 / 375")
- [ ] Skill level breakpoints are labeled on the slider (1, 75, 150, 225, 300, 375)
- [ ] Invalid values are clamped to 1–375
- [ ] Changing skill level updates the displayed recipe list immediately
- [ ] npm run typecheck passes
- [ ] Verify in browser using dev-browser skill

### US-003: View optimized recipe leveling path
**Description:** As a player, I want to see which recipes to craft and in what order so that I level my profession as efficiently as possible.

**Acceptance Criteria:**
- [ ] Recipes are grouped by skill ranges (e.g., "300–310", "310–325")
- [ ] Each recipe entry shows: recipe name, number of crafts needed, skill range (orange/yellow/green color coding)
- [ ] Recipes obtained from an NPC vendor link out to their Wowhead page
- [ ] Recipes below the current skill level are either hidden or visually marked as completed
- [ ] The current active range is visually prominent
- [ ] Each range shows the approximate number of skill points gained
- [ ] npm run typecheck passes
- [ ] Verify in browser using dev-browser skill

### US-004: View remaining materials for current recipe range
**Description:** As a player, I want to see only the remaining materials I need based on my exact skill level within a range, so that I don't over-buy.

**Acceptance Criteria:**
- [ ] Materials list shows item name and remaining quantity needed for the current range
- [ ] Quantities are calculated based on the exact current skill level, not the range start (e.g., if a range is 1–75 and requires 200 Strange Dust total, being at skill 41 shows only the remaining Strange Dust for levels 41–75)
- [ ] Materials are grouped by source: NPC vendor, farming/AH
- [ ] Each material displays its source type with a visual indicator (e.g., badge or icon)
- [ ] Farmed materials show a link to the best farming location (external link, e.g., Wowhead zone/guide)
- [ ] NPC-purchasable materials show the vendor name/location
- [ ] Material quantities recalculate instantly when the skill level changes
- [ ] npm run typecheck passes
- [ ] Verify in browser using dev-browser skill

### US-005: View full remaining shopping list to 375
**Description:** As a player, I want to see the total remaining materials needed from my exact current level to 375 so that I can buy everything in one trip without waste.

**Acceptance Criteria:**
- [ ] A collapsible "Full Shopping List" section shows all remaining materials from current level to 375
- [ ] For the current active range, only the remaining portion of materials is included (not the full range)
- [ ] For future ranges, full material quantities are included
- [ ] Materials are aggregated across all remaining recipe ranges into a single flat list
- [ ] Each material shows total remaining quantity needed
- [ ] Materials are grouped by source: NPC vendor vs. farming/AH
- [ ] Each material displays its source type and relevant link (farming location or vendor info)
- [ ] The list recalculates instantly when the skill level changes
- [ ] The section is collapsed by default to avoid overwhelming the UI
- [ ] npm run typecheck passes
- [ ] Verify in browser using dev-browser skill

### US-006: Track recipe completion progress
**Description:** As a player, I want to check off recipes I've completed so that I can track my progress through the guide.

**Acceptance Criteria:**
- [ ] Each recipe entry has a checkbox
- [ ] Checking a recipe visually marks it as complete (strikethrough or dimmed)
- [ ] Checking all recipes in a range marks that range as complete
- [ ] Progress count is shown per range (e.g., "3/5 crafted")
- [ ] An overall progress indicator shows total completion percentage
- [ ] npm run typecheck passes
- [ ] Verify in browser using dev-browser skill

### US-007: Persist progress in local storage
**Description:** As a player, I want my skill level and completion progress to be remembered when I return so that I don't lose my place.

**Acceptance Criteria:**
- [ ] Selected profession is saved to local storage
- [ ] Current skill level per profession is saved to local storage
- [ ] Recipe completion checkboxes per profession are saved to local storage
- [ ] On page load, the app restores the last state
- [ ] A "Reset Progress" button clears saved data for the current profession (with confirmation dialog)
- [ ] npm run typecheck passes

### US-008: Profession landing page
**Description:** As a player, I want a landing page that shows all professions at a glance so that I can quickly pick one to work on.

**Acceptance Criteria:**
- [ ] Grid/card layout showing all 9 professions
- [ ] Each card shows: profession icon, name, saved skill level (if any), progress bar
- [ ] Cards without saved progress show "Not started"
- [ ] Clicking a card navigates to the profession's leveling guide
- [ ] Responsive layout: 3 columns on desktop, 2 on tablet, 1 on mobile
- [ ] npm run typecheck passes
- [ ] Verify in browser using dev-browser skill

### US-009: Responsive and accessible design
**Description:** As a player, I want the app to work well on any screen size so that I can use it on a second monitor or phone while playing.

**Acceptance Criteria:**
- [ ] Layout is fully responsive from 320px to 1920px+
- [ ] Dark mode is supported and respects system preference
- [ ] All interactive elements are keyboard accessible
- [ ] Sufficient color contrast for readability
- [ ] npm run typecheck passes
- [ ] Verify in browser using dev-browser skill

## Functional Requirements

- FR-1: Display a landing page with a grid of all 9 BC professions as selectable cards
- FR-2: Each profession card shows name, icon, saved skill level, and progress bar
- FR-3: Profession detail page includes a synced number input + slider for current skill level (1–375)
- FR-4: Display the optimized leveling path as a list of recipe ranges, each containing specific recipes with craft counts
- FR-5: Color-code recipes by difficulty relative to skill level (orange = guaranteed skillup, yellow = likely, green = unlikely)
- FR-6: Recipes obtained from NPC vendors link out to their Wowhead page
- FR-7: Show only the remaining materials needed for the current active recipe range, calculated from the exact current skill level within that range (not the range start)
- FR-8: Provide a collapsible "Full Shopping List" aggregating all remaining materials from exact current level to 375 — partial range materials for the active range, full materials for future ranges
- FR-9: Each material displays its source type: "NPC" (with vendor name/location) or "Farming/AH" (with link to best farming location)
- FR-10: Materials in both current-range and shopping list views are grouped by source
- FR-11: Each recipe has a checkbox for tracking completion
- FR-12: Show per-range progress (e.g., "3/5 crafted") and overall profession progress percentage
- FR-13: Persist selected profession, skill levels, and checkbox state in local storage
- FR-14: Provide a "Reset Progress" button per profession with confirmation dialog
- FR-15: All recipe and material data is hardcoded from well-known optimal leveling guides
- FR-16: Recipe data is structured as typed TypeScript data files for easy maintenance
- FR-17: Material data includes source metadata (type: "npc" | "farming", and a URL for vendor/farming location)

## Non-Goals

- No user authentication or server-side accounts
- No gathering profession support (Herbalism, Mining, Skinning) — these don't have crafting recipes
- No Auction House price integration or economy data
- No Classic (1–300) or WotLK (375–450) coverage — BC only
- No recipe discovery/trainer location info (focus is on what to craft, not where to learn)
- No profession specializations (Mooncloth/Shadoweave/Spellfire, Goblin/Gnomish Engineering, etc.) — may be added later
- No multi-language support at launch
- No backend/API — this is a fully static client-side application

## Design Considerations

- Use shadcn/ui components for all UI elements (cards, sliders, inputs, checkboxes, collapsibles, progress bars)
- WoW-inspired color palette: use profession-specific accent colors on cards
- Recipe difficulty colors: orange (#FF8000), yellow (#FFD100), green (#1EFF00) — classic WoW tooltip colors
- Dark mode as the default theme (WoW players typically prefer darker UIs)
- Use Geist font (already configured) for a clean, modern feel
- The landing page should feel like a character sheet — organized, informational, game-adjacent but not cartoonish

## Technical Considerations

- **Data structure:** Each profession has a typed data file exporting an array of `RecipeRange` objects, each containing `Recipe` objects with material requirements. Each recipe must specify its craft count so that partial-range material calculations can be derived (e.g., if 20 crafts span levels 1–75, and the player is at 41, calculate the proportional remaining crafts and materials)
- **Routing:** Use Next.js App Router — `/` for landing, `/[profession]` for detail pages
- **State management:** React state + local storage via a custom hook (e.g., `usePersistedState`)
- **No database required** — all data is static, all state is client-side
- **Performance:** Recipe data files should be code-split per profession to avoid loading all professions at once
- **Type safety:** All recipe/material data should be fully typed with TypeScript interfaces

## Success Metrics

- User can go from landing page to seeing their next recipe in under 3 clicks
- Full shopping list renders correctly for any skill level input
- Progress persists across browser sessions without data loss
- App loads in under 2 seconds on a standard connection
- Fully usable on a 375px-wide phone screen

## Resolved Questions

- **Vendor materials separated?** Yes — materials are grouped by source (NPC vendor vs. farming/AH) with vendor name/location and farming location links.
- **Wowhead links?** Yes, but only for recipes purchased from NPC vendors (not trainer-learned recipes).
- **Profession specializations?** Not for now — added to Non-Goals as a future consideration.
