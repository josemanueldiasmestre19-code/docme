"use client";

import { useState } from "react";
import { Check, ShoppingBag } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useCart } from "@/components/cart/cart-provider";
import type { CartLine } from "@/lib/cart-types";

type Product = Omit<CartLine, "quantity">;

export function AddToCartButton({
  product,
  size = "default",
  variant = "default",
  className,
  fullWidth,
}: {
  product: Product;
  size?: "default" | "sm" | "lg" | "icon";
  variant?: "default" | "secondary" | "outline" | "ghost";
  className?: string;
  fullWidth?: boolean;
}) {
  const { addItem, items } = useCart();
  const [justAdded, setJustAdded] = useState(false);
  const inCart = items.some((l) => l.productId === product.productId);

  return (
    <Button
      type="button"
      size={size}
      variant={variant}
      className={className}
      style={fullWidth ? { width: "100%" } : undefined}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        addItem(product, 1);
        setJustAdded(true);
        toast.success(`Added "${product.title}" to cart`);
        window.setTimeout(() => setJustAdded(false), 1600);
      }}
      aria-label={`Add ${product.title} to cart`}
    >
      {justAdded ? (
        <Check aria-hidden className="size-4" />
      ) : (
        <ShoppingBag aria-hidden className="size-4" />
      )}
      {size !== "icon" && (justAdded ? "Added" : inCart ? "Add another" : "Add to cart")}
    </Button>
  );
}
