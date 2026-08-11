"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";

export function SearchForm({ className }: { className?: string }) {
  const router = useRouter();
  const searchParams = useSearchParams();

  return (
    <form
      role="search"
      className={className}
      onSubmit={(e) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const q = String(formData.get("q") ?? "").trim();
        const params = new URLSearchParams(searchParams.toString());
        if (q) params.set("q", q);
        else params.delete("q");
        router.push(`/catalog?${params.toString()}`);
      }}
    >
      <div className="relative">
        <Search
          aria-hidden
          className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
        />
        <Input
          type="search"
          name="q"
          placeholder="Search templates…"
          aria-label="Search templates"
          defaultValue={searchParams.get("q") ?? ""}
          className="h-9 rounded-full pl-9"
        />
      </div>
    </form>
  );
}
