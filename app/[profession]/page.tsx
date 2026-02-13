"use client";

import { notFound, useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { ProfessionGuide } from "@/components/profession-guide";
import { loadProfessionData } from "@/data";
import { isValidProfessionSlug } from "@/lib/professions";
import type { ProfessionData } from "@/lib/types";

export default function ProfessionPage() {
  const params = useParams<{ profession: string }>();
  const slug = params.profession;
  const isValid = isValidProfessionSlug(slug);

  const [data, setData] = useState<ProfessionData | null>(null);

  useEffect(() => {
    if (isValid) {
      loadProfessionData(slug).then(setData);
    }
  }, [slug, isValid]);

  if (!isValid) {
    notFound();
  }

  if (!data) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="text-muted-foreground">Loading...</div>
      </div>
    );
  }

  return <ProfessionGuide data={data} />;
}
