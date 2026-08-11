import Link from "next/link";
import { CategoryIcon } from "@/components/category-icon";
import type { Category } from "@/generated/prisma/client";

export function FeaturedCategories({ categories }: { categories: Category[] }) {
  return (
    <section className="section-y border-b border-border">
      <div className="container-app">
        <div className="mb-10 flex items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-medium text-foreground sm:text-3xl">
              Browse by category
            </h2>
            <p className="mt-2 text-muted-foreground">
              Every document is organized the way your business actually needs it.
            </p>
          </div>
          <Link
            href="/catalog"
            className="hidden shrink-0 text-sm font-medium text-brand-accent hover:underline sm:block"
          >
            View all templates
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {categories.map((category) => (
            <Link
              key={category.id}
              href={`/category/${category.slug}`}
              className="lift-on-hover group flex flex-col gap-3 rounded-lg border border-border bg-card p-5"
            >
              <span className="flex size-10 items-center justify-center rounded-md bg-brand-accent-subtle text-brand-accent">
                <CategoryIcon name={category.icon} className="size-5" aria-hidden />
              </span>
              <div>
                <h3 className="font-heading text-sm font-medium text-foreground group-hover:text-brand-accent">
                  {category.name}
                </h3>
                <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">
                  {category.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
