import { Suspense } from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getCategories, getCategoryBySlug } from "@/lib/data/categories";
import { getAllFormats, getCatalogProducts, type SortOption } from "@/lib/data/products";
import { CatalogControls } from "@/components/catalog/catalog-controls";
import { ProductGrid } from "@/components/product-grid";
import { CategoryIcon } from "@/components/category-icon";

type Params = Promise<{ slug: string }>;
type SearchParams = Promise<{ q?: string; format?: string; sort?: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);
  if (!category) return {};

  return {
    title: category.name,
    description: category.description,
    alternates: { canonical: `/category/${category.slug}` },
  };
}

export default async function CategoryPage({
  params,
  searchParams,
}: {
  params: Params;
  searchParams: SearchParams;
}) {
  const { slug } = await params;
  const sp = await searchParams;

  const category = await getCategoryBySlug(slug);
  if (!category) notFound();

  const sort = (sp.sort as SortOption) || "popular";

  const [categories, formats, products] = await Promise.all([
    getCategories(),
    getAllFormats(),
    getCatalogProducts({ q: sp.q, categorySlug: slug, format: sp.format, sort }),
  ]);

  return (
    <div className="container-app section-y">
      <div className="mb-8 flex items-start gap-4">
        <span className="flex size-12 shrink-0 items-center justify-center rounded-md bg-brand-accent-subtle text-brand-accent">
          <CategoryIcon name={category.icon} className="size-6" aria-hidden />
        </span>
        <div>
          <h1 className="font-display text-3xl font-medium text-foreground sm:text-4xl">
            {category.name}
          </h1>
          <p className="mt-2 max-w-2xl text-muted-foreground">{category.description}</p>
        </div>
      </div>

      <div className="mb-8">
        <Suspense fallback={<div className="h-24" />}>
          <CatalogControls
            categories={categories}
            formats={formats}
            basePath={`/category/${slug}`}
            showCategoryFilter={false}
          />
        </Suspense>
      </div>

      <ProductGrid
        products={products}
        emptyTitle="No templates match those filters"
        emptyDescription="Try clearing filters or searching all categories."
      />
    </div>
  );
}
