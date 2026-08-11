import { cache } from "react";
import { prisma } from "@/lib/prisma";

export const getCategories = cache(async () => {
  return prisma.category.findMany({ orderBy: { sortOrder: "asc" } });
});

export const getCategoryBySlug = cache(async (slug: string) => {
  return prisma.category.findUnique({ where: { slug } });
});
