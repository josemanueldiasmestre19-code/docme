import { Suspense } from "react";
import type { Metadata } from "next";
import { getCategories } from "@/lib/data/categories";
import { getAllFormats, getCatalogProducts, type SortOption } from "@/lib/data/products";
import { CatalogControls } from "@/components/catalog/catalog-controls";
import { ProductGrid } from "@/components/product-grid";

export const metadata: Metadata = {
  title: "Browse all templates",
  description:
    "Search and filter DocForge's full catalog of business document templates by category, format, and price.",
  alternates: { canonical: "/catalog" },
};

type SearchParams = Promise<{
  q?: string;
  category?: string;
  format?: string;
  sort?: string;
}>;

export default async function CatalogPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const sort = (params.sort as SortOption) || "popular";

  const [categories, formats, products] = await Promise.all([
    getCategories(),
    getAllFormats(),
    getCatalogProducts({
      q: params.q,
      categorySlug: params.category,
      format: params.format,
      sort,
    }),
  ]);

  return (
    <div className="container-app section-y">
      <div className="mb-8">
        <h1 className="font-display text-3xl font-medium text-foreground sm:text-4xl">
          Browse all templates
        </h1>
        <p className="mt-2 text-muted-foreground">
          {products.length} template{products.length === 1 ? "" : "s"} across {categories.length}{" "}
          categories.
        </p>
      </div>

      <div className="mb-8">
        <Suspense fallback={<div className="h-24" />}>
          <CatalogControls categories={categories} formats={formats} basePath="/catalog" />
        </Suspense>
      </div>

      <ProductGrid products={products} />
    </div>
  );
}
