import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { CategoryIcon } from "@/components/category-icon";
import { AddToCartButton } from "@/components/cart/add-to-cart-button";
import { formatPrice, parseJsonArray } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { Category, Product } from "@/generated/prisma/client";

type ProductCardProduct = Pick<
  Product,
  "id" | "slug" | "title" | "priceCents" | "formats" | "isFeatured" | "isBestSeller" | "isNew"
> & { category: Pick<Category, "name" | "slug" | "icon"> };

export function ProductCard({ product }: { product: ProductCardProduct }) {
  const formats = parseJsonArray(product.formats);

  return (
    <div className="group/card lift-on-hover flex flex-col overflow-hidden rounded-lg border border-border bg-card">
      <Link href={`/product/${product.slug}`} className="block" tabIndex={-1} aria-hidden="true">
        <DocumentPreview iconName={product.category.icon} isBundle={formats.length > 2 && product.priceCents >= 14900} />
      </Link>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex items-center justify-between gap-2">
          <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
            {product.category.name}
          </p>
          <div className="flex gap-1">
            {product.isNew && (
              <Badge variant="label" className="border-0">
                New
              </Badge>
            )}
            {product.isBestSeller && (
              <Badge variant="label" className="border-0">
                Best seller
              </Badge>
            )}
          </div>
        </div>

        <Link href={`/product/${product.slug}`}>
          <h3 className="font-heading text-sm leading-snug font-medium text-foreground transition-colors group-hover/card:text-brand-accent">
            {product.title}
          </h3>
        </Link>

        <div className="flex flex-wrap gap-1.5">
          {formats.map((f) => (
            <span
              key={f}
              className="rounded border border-border px-1.5 py-0.5 font-mono text-[10px] tracking-wide text-muted-foreground uppercase"
            >
              {f.replace(".", "")}
            </span>
          ))}
        </div>

        <div className="mt-auto flex items-center justify-between pt-2">
          <p className="font-heading text-base font-semibold text-positive">
            {formatPrice(product.priceCents)}
          </p>
          <AddToCartButton
            product={{
              productId: product.id,
              slug: product.slug,
              title: product.title,
              priceCents: product.priceCents,
              formats,
            }}
            size="sm"
            variant="secondary"
          />
        </div>
      </div>
    </div>
  );
}

function DocumentPreview({ iconName, isBundle }: { iconName: string; isBundle?: boolean }) {
  return (
    <div className="relative flex aspect-[4/3] items-center justify-center bg-surface-2 p-6">
      <div
        className={cn(
          "relative flex h-full w-[68%] flex-col gap-2 rounded-sm border border-border bg-card p-3 shadow-xs transition-transform duration-200 ease-out-premium group-hover/card:-translate-y-0.5",
          isBundle &&
            "before:absolute before:-right-2 before:-bottom-2 before:-z-10 before:h-full before:w-full before:rounded-sm before:border before:border-border before:bg-card before:content-['']"
        )}
        style={{ aspectRatio: "1 / 1.414" }}
      >
        <CategoryIcon name={iconName} className="size-4 text-brand-accent" aria-hidden />
        <div className="mt-1 flex flex-col gap-1.5">
          <div className="h-1.5 w-4/5 rounded-full bg-muted" />
          <div className="h-1.5 w-full rounded-full bg-muted" />
          <div className="h-1.5 w-3/5 rounded-full bg-muted" />
        </div>
        <div className="mt-auto flex flex-col gap-1.5">
          <div className="h-1 w-full rounded-full bg-border" />
          <div className="h-1 w-4/5 rounded-full bg-border" />
        </div>
      </div>
    </div>
  );
}
