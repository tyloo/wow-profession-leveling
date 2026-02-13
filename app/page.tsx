"use client";

import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { usePersistedState } from "@/hooks/use-persisted-state";
import { professions } from "@/lib/professions";
import type { AllProgress } from "@/lib/types";

export default function Home() {
  const [progress] = usePersistedState<AllProgress>("wow-prof-progress", {});

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border/40 bg-card/50 backdrop-blur-sm">
        <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            BC Profession Guide
          </h1>
          <p className="mt-2 text-muted-foreground">
            Burning Crusade profession leveling &mdash; optimized paths from 1
            to 375
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {professions.map((prof) => {
            const saved = progress[prof.slug];
            const skillLevel = saved?.skillLevel ?? 0;
            const pct =
              skillLevel > 0 ? Math.round((skillLevel / 375) * 100) : 0;

            return (
              <Link key={prof.slug} href={`/${prof.slug}`}>
                <Card className="group cursor-pointer border-border/50 bg-card transition-all hover:border-border hover:bg-accent/50 hover:shadow-lg">
                  <CardContent className="flex items-center gap-4 p-5">
                    <div
                      className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg text-2xl"
                      style={{ backgroundColor: `${prof.color}20` }}
                    >
                      {prof.icon}
                    </div>
                    <div className="min-w-0 flex-1">
                      <h2 className="font-semibold tracking-tight group-hover:text-primary">
                        {prof.name}
                      </h2>
                      {skillLevel > 0 ? (
                        <div className="mt-1.5 space-y-1">
                          <div className="flex items-center justify-between text-xs text-muted-foreground">
                            <span>Skill {skillLevel} / 375</span>
                            <span>{pct}%</span>
                          </div>
                          <Progress value={pct} className="h-1.5" />
                        </div>
                      ) : (
                        <p className="mt-1 text-sm text-muted-foreground">
                          Not started
                        </p>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      </main>
    </div>
  );
}
