import { cache } from "react";
import { prisma } from "@/lib/prisma";
import type { Prisma } from "@/generated/prisma/client";

export type SortOption = "popular" | "newest" | "price-asc" | "price-desc";

export type CatalogFilters = {
  q?: string;
  categorySlug?: string;
  format?: string;
  sort?: SortOption;
};

const sortOrderBy: Record<SortOption, Prisma.ProductOrderByWithRelationInput[]> = {
  popular: [{ isBestSeller: "desc" }, { isFeatured: "desc" }, { createdAt: "desc" }],
  newest: [{ createdAt: "desc" }],
  "price-asc": [{ priceCents: "asc" }],
  "price-desc": [{ priceCents: "desc" }],
};

export const getCatalogProducts = cache(async (filters: CatalogFilters) => {
  const { q, categorySlug, format, sort = "popular" } = filters;

  const where: Prisma.ProductWhereInput = {};
  if (q) {
    where.OR = [
      { title: { contains: q } },
      { summary: { contains: q } },
      { category: { name: { contains: q } } },
    ];
  }
  if (categorySlug) {
    where.category = { slug: categorySlug };
  }

  const products = await prisma.product.findMany({
    where,
    include: { category: true, reviews: true },
    orderBy: sortOrderBy[sort],
  });

  const filtered = format
    ? products.filter((p) => (JSON.parse(p.formats) as string[]).includes(format))
    : products;

  return filtered;
});

export const getAllFormats = cache(async () => {
  const products = await prisma.product.findMany({ select: { formats: true } });
  const set = new Set<string>();
  for (const p of products) {
    for (const f of JSON.parse(p.formats) as string[]) set.add(f);
  }
  return Array.from(set).sort();
});

export const getFeaturedProducts = cache(async (limit = 8) => {
  return prisma.product.findMany({
    where: { isFeatured: true },
    include: { category: true, reviews: true },
    orderBy: { createdAt: "desc" },
    take: limit,
  });
});

export const getProductBySlug = cache(async (slug: string) => {
  return prisma.product.findUnique({
    where: { slug },
    include: {
      category: true,
      versions: { orderBy: { releasedAt: "desc" } },
      reviews: { orderBy: { createdAt: "desc" } },
    },
  });
});

export const getRelatedProducts = cache(async (categoryId: string, excludeProductId: string, limit = 4) => {
  return prisma.product.findMany({
    where: { categoryId, id: { not: excludeProductId } },
    include: { category: true, reviews: true },
    orderBy: [{ isBestSeller: "desc" }, { createdAt: "desc" }],
    take: limit,
  });
});

export function averageRating(reviews: { rating: number }[]): number {
  if (reviews.length === 0) return 0;
  return reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
}
