import Link from "next/link";
import { Suspense } from "react";
import type { Session } from "next-auth";
import { getCategories } from "@/lib/data/categories";
import { CategoriesMenu } from "@/components/site-header/categories-menu";
import { HeaderShell } from "@/components/site-header/header-shell";
import { MobileNav } from "@/components/site-header/mobile-nav";
import { SearchForm } from "@/components/site-header/search-form";
import { UserMenu } from "@/components/site-header/user-menu";
import { ThemeToggle } from "@/components/theme-toggle";
import { CartIndicator } from "@/components/cart/cart-indicator";

export async function SiteHeader({ session }: { session: Session | null }) {
  const categories = await getCategories();

  return (
    <HeaderShell>
      <div className="container-app flex h-16 items-center justify-between gap-4">
        <div className="flex items-center gap-6">
          <div className="md:hidden">
            <MobileNav categories={categories} />
          </div>
          <Link
            href="/"
            className="font-display text-xl font-medium tracking-tight text-foreground"
          >
            DocForge
          </Link>
          <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
            <Link
              href="/catalog"
              className="rounded-md px-2 py-1.5 text-sm font-medium text-foreground transition-colors hover:text-brand-accent"
            >
              Browse
            </Link>
            <CategoriesMenu categories={categories} />
            <Link
              href="/blog"
              className="rounded-md px-2 py-1.5 text-sm font-medium text-foreground transition-colors hover:text-brand-accent"
            >
              Blog
            </Link>
          </nav>
        </div>

        <div className="hidden max-w-xs flex-1 md:block">
          <Suspense fallback={<div className="h-9" />}>
            <SearchForm />
          </Suspense>
        </div>

        <div className="flex items-center gap-1">
          <ThemeToggle />
          <CartIndicator />
          <div className="hidden sm:block">
            <UserMenu session={session} />
          </div>
        </div>
      </div>
    </HeaderShell>
  );
}
