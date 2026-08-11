import Link from "next/link";
import type { Metadata } from "next";
import { FileDown, Receipt } from "lucide-react";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { formatDate, formatPrice } from "@/lib/format";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Dashboard",
  robots: { index: false },
};

export default async function DashboardOverviewPage() {
  const session = await auth();
  const userId = session!.user.id;

  const [entitlementCount, orders] = await Promise.all([
    prisma.entitlement.count({ where: { userId } }),
    prisma.order.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
      take: 3,
      include: { items: true },
    }),
  ]);

  return (
    <div className="flex flex-col gap-8">
      <div>
        <p className="text-muted-foreground">
          Welcome back, <span className="font-medium text-foreground">{session!.user.name}</span>.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-lg border border-border bg-card p-5">
          <span className="flex size-9 items-center justify-center rounded-md bg-brand-accent-subtle text-brand-accent">
            <FileDown aria-hidden className="size-4" />
          </span>
          <p className="mt-3 font-display text-2xl font-medium text-foreground">
            {entitlementCount}
          </p>
          <p className="text-sm text-muted-foreground">Templates owned</p>
        </div>
        <div className="rounded-lg border border-border bg-card p-5">
          <span className="flex size-9 items-center justify-center rounded-md bg-brand-accent-subtle text-brand-accent">
            <Receipt aria-hidden className="size-4" />
          </span>
          <p className="mt-3 font-display text-2xl font-medium text-foreground">{orders.length}</p>
          <p className="text-sm text-muted-foreground">Recent orders</p>
        </div>
      </div>

      <div>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-heading text-sm font-medium text-foreground">Recent orders</h2>
          <Link href="/dashboard/orders" className="text-sm font-medium text-brand-accent hover:underline">
            View all
          </Link>
        </div>

        {orders.length === 0 ? (
          <div className="rounded-lg border border-dashed border-border p-8 text-center">
            <p className="text-sm text-muted-foreground">You haven&apos;t purchased anything yet.</p>
            <Button className="mt-4" render={<Link href="/catalog" />}>
              Browse templates
            </Button>
          </div>
        ) : (
          <ul className="flex flex-col gap-3">
            {orders.map((order) => (
              <li
                key={order.id}
                className="flex items-center justify-between rounded-lg border border-border bg-card p-4"
              >
                <div>
                  <p className="text-sm font-medium text-foreground">
                    {order.items.length} item{order.items.length === 1 ? "" : "s"}
                  </p>
                  <p className="text-xs text-muted-foreground">{formatDate(order.createdAt)}</p>
                </div>
                <p className="font-medium text-foreground">{formatPrice(order.totalCents)}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
