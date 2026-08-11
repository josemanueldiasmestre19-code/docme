import Link from "next/link";
import { ProductCard } from "@/components/product-card";
import type { Category, Product, Review } from "@/generated/prisma/client";

type ProductWithRelations = Product & { category: Category; reviews: Review[] };

export function PopularProducts({ products }: { products: ProductWithRelations[] }) {
  return (
    <section className="section-y border-b border-border bg-surface-2/40">
      <div className="container-app">
        <div className="mb-10 flex items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-medium text-foreground sm:text-3xl">
              Popular right now
            </h2>
            <p className="mt-2 text-muted-foreground">
              The documents teams reach for most.
            </p>
          </div>
          <Link
            href="/catalog?sort=popular"
            className="hidden shrink-0 text-sm font-medium text-brand-accent hover:underline sm:block"
          >
            View all templates
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
