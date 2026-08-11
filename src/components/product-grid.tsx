import { PackageSearch } from "lucide-react";
import { ProductCard } from "@/components/product-card";
import { EmptyState } from "@/components/empty-state";
import type { Category, Product, Review } from "@/generated/prisma/client";

type ProductWithRelations = Product & { category: Category; reviews: Review[] };

export function ProductGrid({
  products,
  emptyTitle = "No templates match those filters",
  emptyDescription = "Try a different search term, category, or format.",
}: {
  products: ProductWithRelations[];
  emptyTitle?: string;
  emptyDescription?: string;
}) {
  if (products.length === 0) {
    return <EmptyState icon={PackageSearch} title={emptyTitle} description={emptyDescription} />;
  }

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
