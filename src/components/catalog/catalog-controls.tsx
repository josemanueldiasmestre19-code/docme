"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Search, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import type { Category } from "@/generated/prisma/client";
import type { SortOption } from "@/lib/data/products";

const SORT_LABELS: Record<SortOption, string> = {
  popular: "Most popular",
  newest: "Newest",
  "price-asc": "Price: low to high",
  "price-desc": "Price: high to low",
};

export function CatalogControls({
  categories,
  formats,
  basePath,
  showCategoryFilter = true,
}: {
  categories: Category[];
  formats: string[];
  basePath: string;
  showCategoryFilter?: boolean;
}) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const q = searchParams.get("q") ?? "";
  const category = searchParams.get("category") ?? "all";
  const format = searchParams.get("format") ?? "all";
  const sort = (searchParams.get("sort") as SortOption) || "popular";

  function updateParam(key: string, value: string | null) {
    const params = new URLSearchParams(searchParams.toString());
    if (!value || value === "all") params.delete(key);
    else params.set(key, value);
    router.push(`${basePath}?${params.toString()}`);
  }

  const hasActiveFilters = q || (showCategoryFilter && category !== "all") || format !== "all" || sort !== "popular";

  return (
    <div className="flex flex-col gap-4">
      <form
        role="search"
        onSubmit={(e) => {
          e.preventDefault();
          const formData = new FormData(e.currentTarget);
          updateParam("q", String(formData.get("q") ?? "").trim());
        }}
      >
        <div className="relative max-w-md">
          <Search
            aria-hidden
            className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
          />
          <Input
            type="search"
            name="q"
            placeholder="Search templates…"
            aria-label="Search templates"
            defaultValue={q}
            key={q}
            className="pl-9"
          />
        </div>
      </form>

      <div className="flex flex-wrap items-center gap-3">
        {showCategoryFilter && (
          <Select value={category} onValueChange={(v) => updateParam("category", v)}>
            <SelectTrigger aria-label="Filter by category" className="min-w-40">
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All categories</SelectItem>
              {categories.map((c) => (
                <SelectItem key={c.id} value={c.slug}>
                  {c.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}

        <Select value={format} onValueChange={(v) => updateParam("format", v)}>
          <SelectTrigger aria-label="Filter by format" className="min-w-32">
            <SelectValue placeholder="Format" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All formats</SelectItem>
            {formats.map((f) => (
              <SelectItem key={f} value={f}>
                {f}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={sort} onValueChange={(v) => updateParam("sort", v)}>
          <SelectTrigger aria-label="Sort by" className="min-w-40">
            <SelectValue placeholder="Sort" />
          </SelectTrigger>
          <SelectContent>
            {(Object.keys(SORT_LABELS) as SortOption[]).map((key) => (
              <SelectItem key={key} value={key}>
                {SORT_LABELS[key]}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {hasActiveFilters && (
          <Button variant="ghost" size="sm" onClick={() => router.push(basePath)}>
            <X aria-hidden className="size-3.5" />
            Clear filters
          </Button>
        )}
      </div>
    </div>
  );
}
