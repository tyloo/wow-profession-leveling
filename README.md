# BC Profession Leveling Guide

A web app for optimized Burning Crusade profession leveling paths from 1 to 375. Track your progress, view step-by-step recipes, and generate shopping lists for each profession.

## Professions

Alchemy, Blacksmithing, Cooking, Enchanting, Engineering, First Aid, Jewelcrafting, Leatherworking, and Tailoring.

## Features

- **Step-by-step guides** for each profession with optimized leveling paths
- **Progress tracking** with skill level input and recipe completion checkboxes
- **Shopping list** modal that consolidates materials based on your current skill level
- **Inline materials** shown per recipe so you know what to gather
- **Persistent state** saved to localStorage across sessions
- **Hide completed** toggle to focus on remaining recipes

## Tech Stack

- [Next.js](https://nextjs.org) 16 (App Router)
- [React](https://react.dev) 19 with React Compiler
- [TypeScript](https://www.typescriptlang.org) 5
- [Tailwind CSS](https://tailwindcss.com) 4
- [shadcn/ui](https://ui.shadcn.com) (Radix UI primitives)
- [Biome](https://biomejs.dev) for linting and formatting

## Getting Started

```bash
# Install dependencies
pnpm install

# Run the dev server
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Scripts

| Command | Description |
| --- | --- |
| `pnpm dev` | Start development server |
| `pnpm build` | Create production build |
| `pnpm start` | Serve production build |
| `pnpm typecheck` | Run TypeScript type checking |
| `pnpm lint` | Run Biome linter |
| `pnpm format` | Format code with Biome |

## Project Structure

```
app/
  page.tsx                 # Landing page with profession grid
  [profession]/page.tsx    # Dynamic profession detail page
components/
  profession-guide.tsx     # Main guide component
  ui/                      # shadcn/ui components
data/
  alchemy.ts ... tailoring.ts  # Profession leveling data
hooks/
  use-persisted-state.ts   # localStorage hook with debounced writes
lib/
  calculations.ts          # Shopping list & progress calculations
  professions.ts           # Profession metadata
  types.ts                 # TypeScript types
```

## License

[MIT](LICENSE) - Julien 'Tyloo' Bonvarlet
