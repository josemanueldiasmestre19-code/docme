import type { Metadata } from "next";
import { getCategories } from "@/lib/data/categories";
import { getFeaturedProducts } from "@/lib/data/products";
import { Hero } from "@/components/home/hero";
import { StatRow } from "@/components/home/stat-row";
import { FeaturedCategories } from "@/components/home/featured-categories";
import { PopularProducts } from "@/components/home/popular-products";
import { Testimonials } from "@/components/home/testimonials";
import { Benefits } from "@/components/home/benefits";
import { NewsletterSection } from "@/components/home/newsletter-section";

export const metadata: Metadata = {
  title: "Premium business document templates",
  description:
    "Browse pitch decks, financial models, contracts, HR kits, and SOPs built the way top-tier investors, lawyers, and operators expect.",
  alternates: { canonical: "/" },
};

export default async function HomePage() {
  const [categories, featuredProducts] = await Promise.all([
    getCategories(),
    getFeaturedProducts(8),
  ]);

  return (
    <>
      <Hero />
      <StatRow />
      <FeaturedCategories categories={categories.slice(0, 8)} />
      <PopularProducts products={featuredProducts} />
      <Testimonials />
      <Benefits />
      <NewsletterSection />
    </>
  );
}
