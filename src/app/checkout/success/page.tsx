import Link from "next/link";
import type { Metadata } from "next";
import { CheckCircle2, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { fulfillCheckoutSession } from "@/lib/checkout-fulfillment";
import { formatPrice } from "@/lib/format";

export const metadata: Metadata = {
  title: "Order confirmed",
  robots: { index: false },
};

type SearchParams = Promise<{ session_id?: string }>;

export default async function CheckoutSuccessPage({ searchParams }: { searchParams: SearchParams }) {
  const { session_id } = await searchParams;

  if (!session_id) {
    return (
      <StatusPanel
        icon={Clock}
        title="No order found"
        description="We couldn't find a checkout session to confirm. If you just paid, check your dashboard."
      />
    );
  }

  let order: Awaited<ReturnType<typeof fulfillCheckoutSession>> = null;
  try {
    order = await fulfillCheckoutSession(session_id);
  } catch {
    order = null;
  }

  if (!order) {
    return (
      <StatusPanel
        icon={Clock}
        title="Finishing up your order"
        description="Payment is confirmed and we're finalizing your order. It'll appear in your dashboard within a minute — refresh this page if it doesn't show up right away."
      />
    );
  }

  return (
    <div className="container-app section-y flex flex-col items-center text-center">
      <span className="flex size-14 items-center justify-center rounded-full bg-positive/10 text-positive">
        <CheckCircle2 aria-hidden className="size-7" />
      </span>
      <h1 className="mt-6 font-display text-3xl font-medium text-foreground">
        Order confirmed
      </h1>
      <p className="mt-2 max-w-md text-muted-foreground">
        Thanks for your purchase. Your files are ready to download from your dashboard.
      </p>

      <div className="mt-8 w-full max-w-sm rounded-lg border border-border bg-card p-5 text-left">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Order</span>
          <span className="font-mono text-xs">{order.id}</span>
        </div>
        <div className="mt-2 flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Total paid</span>
          <span className="font-medium text-foreground">{formatPrice(order.totalCents)}</span>
        </div>
      </div>

      <Button size="lg" className="mt-8" render={<Link href="/dashboard/orders" />}>
        Go to your downloads
      </Button>
    </div>
  );
}

function StatusPanel({
  icon: Icon,
  title,
  description,
}: {
  icon: typeof Clock;
  title: string;
  description: string;
}) {
  return (
    <div className="container-app section-y flex flex-col items-center text-center">
      <span className="flex size-14 items-center justify-center rounded-full bg-surface-2 text-muted-foreground">
        <Icon aria-hidden className="size-7" />
      </span>
      <h1 className="mt-6 font-display text-2xl font-medium text-foreground">{title}</h1>
      <p className="mt-2 max-w-md text-muted-foreground">{description}</p>
      <Button className="mt-8" render={<Link href="/dashboard" />}>
        Go to dashboard
      </Button>
    </div>
  );
}
