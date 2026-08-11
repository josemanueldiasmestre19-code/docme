import Link from "next/link";
import type { Metadata } from "next";
import { XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Checkout canceled",
  robots: { index: false },
};

export default function CheckoutCancelPage() {
  return (
    <div className="container-app section-y flex flex-col items-center text-center">
      <span className="flex size-14 items-center justify-center rounded-full bg-surface-2 text-muted-foreground">
        <XCircle aria-hidden className="size-7" />
      </span>
      <h1 className="mt-6 font-display text-3xl font-medium text-foreground">
        Checkout canceled
      </h1>
      <p className="mt-2 max-w-md text-muted-foreground">
        No charge was made. Your cart is still saved if you&apos;d like to try again.
      </p>
      <div className="mt-8 flex gap-3">
        <Button render={<Link href="/cart" />}>Return to cart</Button>
        <Button variant="secondary" render={<Link href="/catalog" />}>
          Keep browsing
        </Button>
      </div>
    </div>
  );
}
