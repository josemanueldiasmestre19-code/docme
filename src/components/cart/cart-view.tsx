"use client";

import Link from "next/link";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { EmptyState } from "@/components/empty-state";
import { useCart } from "@/components/cart/cart-provider";
import { formatPrice } from "@/lib/format";
import { createCheckoutSession } from "@/lib/actions/checkout";

export function CartView({ isSignedIn }: { isSignedIn: boolean }) {
  const { items, setQuantity, removeItem, subtotalCents, isHydrated } = useCart();

  if (!isHydrated) {
    return (
      <div className="grid gap-10 lg:grid-cols-[1fr_360px]">
        <div className="flex flex-col gap-4">
          <Skeleton className="h-24 w-full rounded-lg" />
          <Skeleton className="h-24 w-full rounded-lg" />
        </div>
        <Skeleton className="h-48 w-full rounded-lg" />
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <EmptyState
        icon={ShoppingBag}
        title="Your cart is empty"
        description="Browse the catalog to find your next template."
        action={
          <Button render={<Link href="/catalog" />}>Browse templates</Button>
        }
      />
    );
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_360px]">
      <ul className="flex flex-col gap-4">
        {items.map((line) => (
          <li
            key={line.productId}
            className="flex flex-col gap-4 rounded-lg border border-border bg-card p-4 sm:flex-row sm:items-center"
          >
            <div className="min-w-0 flex-1">
              <Link
                href={`/product/${line.slug}`}
                className="font-heading text-sm font-medium text-foreground hover:text-brand-accent"
              >
                {line.title}
              </Link>
              <div className="mt-1 flex flex-wrap gap-1.5">
                {line.formats.map((f) => (
                  <span
                    key={f}
                    className="rounded border border-border px-1.5 py-0.5 font-mono text-[10px] tracking-wide text-muted-foreground uppercase"
                  >
                    {f.replace(".", "")}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <div className="flex items-center rounded-md border border-border">
                <button
                  type="button"
                  aria-label={`Decrease quantity of ${line.title}`}
                  className="flex size-9 items-center justify-center text-muted-foreground transition-colors hover:text-foreground disabled:opacity-40"
                  onClick={() => setQuantity(line.productId, line.quantity - 1)}
                >
                  <Minus aria-hidden className="size-3.5" />
                </button>
                <span className="w-8 text-center text-sm font-medium tabular-nums">
                  {line.quantity}
                </span>
                <button
                  type="button"
                  aria-label={`Increase quantity of ${line.title}`}
                  className="flex size-9 items-center justify-center text-muted-foreground transition-colors hover:text-foreground"
                  onClick={() => setQuantity(line.productId, line.quantity + 1)}
                >
                  <Plus aria-hidden className="size-3.5" />
                </button>
              </div>

              <p className="w-20 text-right font-heading text-sm font-semibold text-foreground">
                {formatPrice(line.priceCents * line.quantity)}
              </p>

              <button
                type="button"
                aria-label={`Remove ${line.title} from cart`}
                className="flex size-9 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
                onClick={() => removeItem(line.productId)}
              >
                <Trash2 aria-hidden className="size-4" />
              </button>
            </div>
          </li>
        ))}
      </ul>

      <div className="h-fit rounded-lg border border-border bg-surface-2/50 p-5">
        <h2 className="font-heading text-sm font-medium text-foreground">Order summary</h2>
        <div className="mt-4 flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Subtotal</span>
          <span className="font-medium text-foreground">{formatPrice(subtotalCents)}</span>
        </div>
        <p className="mt-1 text-xs text-muted-foreground">
          Taxes, if applicable, are calculated at checkout.
        </p>

        <div className="mt-4 border-t border-border pt-4">
          {isSignedIn ? (
            <form action={createCheckoutSession}>
              <Button type="submit" size="lg" className="w-full">
                Proceed to checkout
              </Button>
            </form>
          ) : (
            <Button size="lg" className="w-full" render={<Link href="/sign-in?callbackUrl=/cart" />}>
              Sign in to checkout
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
