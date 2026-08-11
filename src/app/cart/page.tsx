import type { Metadata } from "next";
import { auth } from "@/lib/auth";
import { CartView } from "@/components/cart/cart-view";

export const metadata: Metadata = {
  title: "Your cart",
  robots: { index: false },
};

export default async function CartPage() {
  const session = await auth();

  return (
    <div className="container-app section-y">
      <h1 className="mb-8 font-display text-3xl font-medium text-foreground sm:text-4xl">
        Your cart
      </h1>
      <CartView isSignedIn={!!session?.user} />
    </div>
  );
}
