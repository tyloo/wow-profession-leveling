"use client";

import {
  ChevronDown,
  ExternalLink,
  Eye,
  EyeOff,
  RotateCcw,
  ShoppingCart,
  Store,
  Swords,
} from "lucide-react";
import Link from "next/link";
import { useCallback, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { usePersistedState } from "@/hooks/use-persisted-state";
import {
  getActiveRange,
  getFullShoppingList,
  getMaterialsForRange,
  getOverallProgress,
  getRangeProgress,
  getRemainingCraftsInRange,
} from "@/lib/calculations";
import type {
  AllProgress,
  Material,
  ProfessionData,
  ProfessionProgress,
  Recipe,
  RecipeRange,
} from "@/lib/types";

const DEFAULT_PROGRESS: ProfessionProgress = {
  skillLevel: 1,
  completedRecipes: {},
};

const DIFFICULTY_COLORS = {
  orange: "#FF8000",
  yellow: "#FFD100",
  green: "#1EFF00",
};

function getDifficultyColor(skillLevel: number, range: RecipeRange): string {
  const rangeSpan = range.skillEnd - range.skillStart;
  const progress = (skillLevel - range.skillStart) / rangeSpan;
  if (progress < 0.33) return DIFFICULTY_COLORS.orange;
  if (progress < 0.66) return DIFFICULTY_COLORS.yellow;
  return DIFFICULTY_COLORS.green;
}

function MaterialList({
  materials,
  title,
}: {
  materials: Material[];
  title: string;
}) {
  const npcMaterials: Material[] = [];
  const farmMaterials: Material[] = [];

  for (const m of materials) {
    if (m.source.type === "npc") {
      npcMaterials.push(m);
    } else {
      farmMaterials.push(m);
    }
  }

  if (materials.length === 0) {
    return (
      <p className="text-sm text-muted-foreground">No materials needed.</p>
    );
  }

  return (
    <div className="space-y-3">
      <h3 className="text-sm font-medium text-muted-foreground">{title}</h3>

      {npcMaterials.length > 0 ? (
        <div className="space-y-1">
          <div className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
            <Store className="h-3.5 w-3.5" />
            NPC Vendor
          </div>
          {npcMaterials.map((mat) => (
            <div
              key={mat.id}
              className="flex items-center justify-between rounded-md bg-accent/30 px-3 py-1.5 text-sm"
            >
              <span>{mat.name}</span>
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs text-muted-foreground">
                  {mat.source.name}
                </span>
                <Badge variant="secondary" className="font-mono text-xs">
                  x{mat.quantity}
                </Badge>
              </div>
            </div>
          ))}
        </div>
      ) : null}

      {farmMaterials.length > 0 ? (
        <div className="space-y-1">
          <div className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
            <Swords className="h-3.5 w-3.5" />
            Farming / AH
          </div>
          {farmMaterials.map((mat) => (
            <div
              key={mat.id}
              className="flex items-center justify-between rounded-md bg-accent/30 px-3 py-1.5 text-sm"
            >
              <span>{mat.name}</span>
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs text-muted-foreground">
                  {mat.source.name}
                </span>
                <Badge variant="secondary" className="font-mono text-xs">
                  x{mat.quantity}
                </Badge>
              </div>
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}

function RecipeMaterials({ materials }: { materials: Recipe["materials"] }) {
  if (materials.length === 0) return null;

  return (
    <div className="mt-1 flex flex-wrap gap-1.5">
      {materials.map((mat) => (
        <span
          key={mat.id}
          className="inline-flex items-center gap-1 rounded bg-accent/40 px-1.5 py-0.5 text-xs text-muted-foreground"
        >
          {mat.name}
          <span className="font-mono">x{mat.quantity}</span>
        </span>
      ))}
    </div>
  );
}

export function ProfessionGuide({ data }: { data: ProfessionData }) {
  const [allProgress, setAllProgress] = usePersistedState<AllProgress>(
    "wow-prof-progress",
    {},
  );
  const [resetDialogOpen, setResetDialogOpen] = useState(false);
  const [shoppingListOpen, setShoppingListOpen] = useState(false);
  const [hideCompleted, setHideCompleted] = useState(false);

  const profProgress: ProfessionProgress =
    allProgress[data.meta.slug] ?? DEFAULT_PROGRESS;

  const skillLevel = profProgress.skillLevel;
  const completedRecipes = profProgress.completedRecipes;

  // Stable callback: reads current state from `prev`, no dependency on profProgress
  const updateProgress = useCallback(
    (updater: (current: ProfessionProgress) => Partial<ProfessionProgress>) => {
      setAllProgress((prev) => {
        const current = prev[data.meta.slug] ?? DEFAULT_PROGRESS;
        return {
          ...prev,
          [data.meta.slug]: {
            ...current,
            ...updater(current),
          },
        };
      });
    },
    [data.meta.slug, setAllProgress],
  );

  // Stable: only depends on stable updateProgress
  const setSkillLevel = useCallback(
    (level: number) => {
      const clamped = Math.max(1, Math.min(375, level));
      updateProgress(() => ({ skillLevel: clamped }));
    },
    [updateProgress],
  );

  // Stable: only depends on stable updateProgress
  const toggleRecipe = useCallback(
    (recipeId: string) => {
      updateProgress((current) => ({
        completedRecipes: {
          ...current.completedRecipes,
          [recipeId]: !current.completedRecipes[recipeId],
        },
      }));
    },
    [updateProgress],
  );

  const resetProgress = useCallback(() => {
    setAllProgress((prev) => {
      const next = { ...prev };
      delete next[data.meta.slug];
      return next;
    });
    setResetDialogOpen(false);
  }, [data.meta.slug, setAllProgress]);

  const skillPct = Math.round((skillLevel / 375) * 100);
  const activeRange = getActiveRange(data.ranges, skillLevel);
  const overall = getOverallProgress(data.ranges, completedRecipes);
  const shoppingList = getFullShoppingList(data.ranges, skillLevel);

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-10 border-b border-border/40 bg-background/95 backdrop-blur-sm">
        <div className="mx-auto max-w-4xl px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Link
                href="/"
                className="text-sm text-muted-foreground hover:text-foreground"
              >
                &larr; Back
              </Link>
              <Separator orientation="vertical" className="h-6" />
              <div
                className="flex h-10 w-10 items-center justify-center rounded-lg text-xl"
                style={{ backgroundColor: `${data.meta.color}20` }}
              >
                {data.meta.icon}
              </div>
              <h1 className="text-xl font-bold tracking-tight sm:text-2xl">
                {data.meta.name}
              </h1>
            </div>

            <div className="flex items-center gap-2">
              <Dialog
                open={shoppingListOpen}
                onOpenChange={setShoppingListOpen}
              >
                <DialogTrigger asChild>
                  <Button variant="outline" size="sm">
                    <ShoppingCart className="h-3.5 w-3.5" />
                    Shopping List
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-lg max-h-[85vh] flex flex-col">
                  <DialogHeader>
                    <DialogTitle className="flex items-center gap-2">
                      <ShoppingCart className="h-4 w-4" />
                      Shopping List to 375
                    </DialogTitle>
                    <DialogDescription>
                      All remaining materials from skill level {skillLevel} to
                      375.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="overflow-y-auto flex-1 pr-2">
                    <MaterialList
                      materials={shoppingList}
                      title="All remaining materials"
                    />
                  </div>
                </DialogContent>
              </Dialog>

              <Dialog open={resetDialogOpen} onOpenChange={setResetDialogOpen}>
                <DialogTrigger asChild>
                  <Button variant="ghost" size="sm">
                    <RotateCcw className="h-3.5 w-3.5" />
                    Reset
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Reset Progress</DialogTitle>
                    <DialogDescription>
                      This will clear your skill level and all recipe checkboxes
                      for {data.meta.name}. This cannot be undone.
                    </DialogDescription>
                  </DialogHeader>
                  <DialogFooter>
                    <Button
                      variant="outline"
                      onClick={() => setResetDialogOpen(false)}
                    >
                      Cancel
                    </Button>
                    <Button variant="destructive" onClick={resetProgress}>
                      Reset
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-4xl space-y-6 px-4 py-6 sm:px-6 lg:px-8">
        {/* Skill Level Input */}
        <Card>
          <CardContent className="space-y-3 p-5">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Current Skill Level</span>
              <div className="flex items-center gap-2">
                <Input
                  type="number"
                  min={1}
                  max={375}
                  value={skillLevel}
                  onChange={(e) => setSkillLevel(Number(e.target.value))}
                  className="h-8 w-20 text-center font-mono"
                />
                <span className="text-sm text-muted-foreground">/ 375</span>
              </div>
            </div>
            <Progress value={skillPct} className="h-2" />
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>
                Overall progress: {overall.completed}/{overall.total} recipes (
                {overall.percentage}%)
              </span>
            </div>
          </CardContent>
        </Card>

        {/* Current Range Materials */}
        {activeRange ? (
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">
                Materials for {activeRange.skillStart}&ndash;
                {activeRange.skillEnd}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <MaterialList
                materials={getMaterialsForRange(activeRange, skillLevel)}
                title="Remaining materials for current range"
              />
            </CardContent>
          </Card>
        ) : null}

        {/* Recipe Ranges */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">Leveling Path</h2>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setHideCompleted((prev) => !prev)}
              className="text-xs text-muted-foreground"
            >
              {hideCompleted ? (
                <EyeOff className="h-3.5 w-3.5" />
              ) : (
                <Eye className="h-3.5 w-3.5" />
              )}
              {hideCompleted ? "Show completed" : "Hide completed"}
            </Button>
          </div>
          {data.ranges.map((range) => {
            const isActive =
              skillLevel >= range.skillStart && skillLevel < range.skillEnd;
            const isCompleted = skillLevel >= range.skillEnd;

            if (hideCompleted && isCompleted) return null;

            const rangeProgress = getRangeProgress(range, completedRecipes);
            const remaining = getRemainingCraftsInRange(range, skillLevel);
            const diffColor = isActive
              ? getDifficultyColor(skillLevel, range)
              : undefined;

            return (
              <RangeCard
                key={range.id}
                range={range}
                isActive={isActive}
                isCompleted={isCompleted}
                rangeProgress={rangeProgress}
                remaining={remaining}
                diffColor={diffColor}
                completedRecipes={completedRecipes}
                toggleRecipe={toggleRecipe}
              />
            );
          })}
        </div>
      </main>
    </div>
  );
}

function RangeCard({
  range,
  isActive,
  isCompleted,
  rangeProgress,
  remaining,
  diffColor,
  completedRecipes,
  toggleRecipe,
}: {
  range: RecipeRange;
  isActive: boolean;
  isCompleted: boolean;
  rangeProgress: { completed: number; total: number };
  remaining: {
    recipe: RecipeRange["recipes"][number];
    remainingCrafts: number;
  }[];
  diffColor: string | undefined;
  completedRecipes: Record<string, boolean>;
  toggleRecipe: (recipeId: string) => void;
}) {
  const [open, setOpen] = useState(!isCompleted);

  return (
    <Collapsible open={open} onOpenChange={setOpen}>
      <Card
        className={`transition-all ${
          isActive
            ? "border-primary/50 shadow-md"
            : isCompleted
              ? "opacity-60"
              : ""
        }`}
      >
        <CollapsibleTrigger asChild>
          <CardHeader className="cursor-pointer select-none pb-2 hover:bg-accent/20">
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2 text-base">
                {isActive ? (
                  <div
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: diffColor }}
                  />
                ) : null}
                {isCompleted ? (
                  <span className="text-muted-foreground">&#10003;</span>
                ) : null}
                {range.skillStart}&ndash;{range.skillEnd}
                <span className="text-sm font-normal text-muted-foreground">
                  (+{range.skillEnd - range.skillStart} skill points)
                </span>
              </CardTitle>
              <div className="flex items-center gap-2">
                <span className="text-xs text-muted-foreground">
                  {rangeProgress.completed}/{rangeProgress.total} done
                </span>
                <ChevronDown
                  className={`h-4 w-4 text-muted-foreground transition-transform ${open ? "rotate-180" : ""}`}
                />
              </div>
            </div>
          </CardHeader>
        </CollapsibleTrigger>
        <CollapsibleContent>
          <CardContent className="space-y-1.5 pb-4">
            {range.recipes.map((recipe) => {
              const isRecipeComplete = !!completedRecipes[recipe.id];
              const remainingInfo = remaining.find(
                (r) => r.recipe.id === recipe.id,
              );
              const craftsLeft = remainingInfo?.remainingCrafts ?? 0;

              return (
                <div
                  key={recipe.id}
                  className={`rounded-md px-3 py-2 transition-colors hover:bg-accent/30 ${
                    isRecipeComplete ? "opacity-50" : ""
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Checkbox
                      id={recipe.id}
                      checked={isRecipeComplete}
                      onCheckedChange={() => toggleRecipe(recipe.id)}
                    />
                    <label
                      htmlFor={recipe.id}
                      className={`flex flex-1 cursor-pointer items-center justify-between text-sm ${
                        isRecipeComplete
                          ? "line-through text-muted-foreground"
                          : ""
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        {recipe.name}
                        {recipe.vendorUrl ? (
                          <a
                            href={recipe.vendorUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-muted-foreground hover:text-foreground"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        ) : null}
                      </span>
                      <span className="flex items-center gap-2">
                        {isActive && craftsLeft > 0 ? (
                          <span className="text-xs text-muted-foreground">
                            {craftsLeft} left
                          </span>
                        ) : null}
                        <Badge variant="outline" className="font-mono text-xs">
                          x{recipe.craftCount}
                        </Badge>
                      </span>
                    </label>
                  </div>
                  {!isRecipeComplete ? (
                    <div className="ml-9">
                      <RecipeMaterials materials={recipe.materials} />
                    </div>
                  ) : null}
                </div>
              );
            })}
          </CardContent>
        </CollapsibleContent>
      </Card>
    </Collapsible>
  );
}
