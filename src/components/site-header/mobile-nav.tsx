"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { Menu } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { SearchForm } from "@/components/site-header/search-form";
import type { Category } from "@/generated/prisma/client";

export function MobileNav({ categories }: { categories: Category[] }) {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger render={<Button variant="ghost" size="icon" aria-label="Open menu" />}>
        <Menu aria-hidden className="size-4" />
      </SheetTrigger>
      <SheetContent side="left" className="w-4/5 sm:max-w-xs">
        <SheetHeader>
          <SheetTitle className="font-display text-xl">DocForge</SheetTitle>
        </SheetHeader>
        <div className="flex flex-col gap-6 overflow-y-auto px-4 pb-6">
          <Suspense fallback={<div className="h-10" />}>
            <SearchForm />
          </Suspense>
          <nav className="flex flex-col gap-1" aria-label="Mobile">
            <MobileLink href="/catalog" onNavigate={() => setOpen(false)}>
              Browse all templates
            </MobileLink>
            <MobileLink href="/blog" onNavigate={() => setOpen(false)}>
              Blog
            </MobileLink>
          </nav>
          <div>
            <p className="mb-2 px-2 text-xs font-medium tracking-wide text-muted-foreground uppercase">
              Categories
            </p>
            <nav className="flex flex-col gap-1" aria-label="Categories">
              {categories.map((category) => (
                <MobileLink
                  key={category.id}
                  href={`/category/${category.slug}`}
                  onNavigate={() => setOpen(false)}
                >
                  {category.name}
                </MobileLink>
              ))}
            </nav>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}

function MobileLink({
  href,
  children,
  onNavigate,
}: {
  href: string;
  children: React.ReactNode;
  onNavigate: () => void;
}) {
  return (
    <Link
      href={href}
      onClick={onNavigate}
      className="rounded-md px-2 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
    >
      {children}
    </Link>
  );
}
