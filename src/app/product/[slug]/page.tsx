import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Check } from "lucide-react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Badge } from "@/components/ui/badge";
import { RatingStars } from "@/components/rating-stars";
import { ProductPreview } from "@/components/product/product-preview";
import { ReviewList } from "@/components/product/review-list";
import { VersionHistory } from "@/components/product/version-history";
import { ProductGrid } from "@/components/product-grid";
import { AddToCartButton } from "@/components/cart/add-to-cart-button";
import { averageRating, getProductBySlug, getRelatedProducts } from "@/lib/data/products";
import { formatPrice, parseJsonArray } from "@/lib/format";

type Params = Promise<{ slug: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return {};

  return {
    title: product.title,
    description: product.summary,
    alternates: { canonical: `/product/${product.slug}` },
    openGraph: {
      title: product.title,
      description: product.summary,
    },
  };
}

export default async function ProductPage({ params }: { params: Params }) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  const related = await getRelatedProducts(product.categoryId, product.id, 4);
  const rating = averageRating(product.reviews);
  const features = parseJsonArray(product.features);
  const formats = parseJsonArray(product.formats);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title,
    description: product.summary,
    sku: product.id,
    category: product.category.name,
    offers: {
      "@type": "Offer",
      priceCurrency: "USD",
      price: (product.priceCents / 100).toFixed(2),
      availability: "https://schema.org/InStock",
      url: `${process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"}/product/${product.slug}`,
    },
    ...(product.reviews.length > 0 && {
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: rating.toFixed(1),
        reviewCount: product.reviews.length,
      },
    }),
  };

  return (
    <div className="container-app section-y">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Breadcrumb className="mb-8">
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink render={<Link href="/" />}>Home</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink render={<Link href={`/category/${product.category.slug}`} />}>
              {product.category.name}
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage className="line-clamp-1">{product.title}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <ProductPreview
          iconName={product.category.icon}
          title={product.title}
          version={product.currentVersion}
        />

        <div className="flex flex-col gap-6">
          <div>
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <Link
                href={`/category/${product.category.slug}`}
                className="text-xs font-medium tracking-wide text-brand-accent uppercase hover:underline"
              >
                {product.category.name}
              </Link>
              {product.isNew && <Badge variant="label">New</Badge>}
              {product.isBestSeller && <Badge variant="label">Best seller</Badge>}
            </div>
            <h1 className="font-display text-3xl font-medium text-balance text-foreground sm:text-4xl">
              {product.title}
            </h1>
            {product.reviews.length > 0 && (
              <div className="mt-3 flex items-center gap-2">
                <RatingStars rating={rating} />
                <span className="text-sm text-muted-foreground">
                  {rating.toFixed(1)} ({product.reviews.length} review
                  {product.reviews.length === 1 ? "" : "s"})
                </span>
              </div>
            )}
          </div>

          <p className="text-base leading-relaxed text-muted-foreground">{product.summary}</p>

          <div className="flex flex-wrap gap-2">
            {formats.map((f) => (
              <span
                key={f}
                className="rounded border border-border px-2 py-1 font-mono text-xs tracking-wide text-muted-foreground uppercase"
              >
                {f.replace(".", "")}
              </span>
            ))}
          </div>

          <div className="flex items-center justify-between rounded-lg border border-border bg-surface-2/50 p-4">
            <div>
              <p className="font-display text-3xl font-semibold text-positive">
                {formatPrice(product.priceCents)}
              </p>
              <p className="text-xs text-muted-foreground">One-time purchase · v{product.currentVersion}</p>
            </div>
            <AddToCartButton
              product={{
                productId: product.id,
                slug: product.slug,
                title: product.title,
                priceCents: product.priceCents,
                formats,
              }}
              size="lg"
            />
          </div>

          <div>
            <h2 className="mb-3 font-heading text-sm font-medium text-foreground">What&apos;s included</h2>
            <ul className="flex flex-col gap-2">
              {features.map((feature) => (
                <li key={feature} className="flex items-start gap-2 text-sm text-foreground">
                  <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-positive" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="mt-20 grid gap-16 lg:grid-cols-[1fr_320px]">
        <div className="flex flex-col gap-16">
          <section id="description">
            <h2 className="mb-4 font-display text-2xl font-medium text-foreground">Description</h2>
            <p className="text-base leading-relaxed text-muted-foreground">{product.description}</p>
          </section>

          <section id="versions">
            <h2 className="mb-4 font-display text-2xl font-medium text-foreground">Version history</h2>
            <VersionHistory versions={product.versions} />
          </section>

          <section id="reviews">
            <h2 className="mb-4 font-display text-2xl font-medium text-foreground">Customer reviews</h2>
            <ReviewList reviews={product.reviews} average={rating} />
          </section>
        </div>

        <aside className="flex flex-col gap-8">
          <section id="license" className="rounded-lg border border-border bg-card p-5">
            <h2 className="mb-3 font-heading text-sm font-medium text-foreground">License summary</h2>
            <p className="text-sm leading-relaxed text-muted-foreground">{product.license}</p>
          </section>

          <section className="rounded-lg border border-border bg-card p-5">
            <h2 className="mb-3 font-heading text-sm font-medium text-foreground">File formats</h2>
            <div className="flex flex-wrap gap-2">
              {formats.map((f) => (
                <span
                  key={f}
                  className="rounded border border-border px-2 py-1 font-mono text-xs tracking-wide text-muted-foreground uppercase"
                >
                  {f.replace(".", "")}
                </span>
              ))}
            </div>
          </section>
        </aside>
      </div>

      {related.length > 0 && (
        <section className="mt-20">
          <h2 className="mb-6 font-display text-2xl font-medium text-foreground">
            More from {product.category.name}
          </h2>
          <ProductGrid products={related} />
        </section>
      )}
    </div>
  );
}
