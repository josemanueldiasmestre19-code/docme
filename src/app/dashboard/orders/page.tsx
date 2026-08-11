import Link from "next/link";
import type { Metadata } from "next";
import { Download, PackageOpen } from "lucide-react";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { createDownloadToken } from "@/lib/download-token";
import { formatDate, formatPrice, parseJsonArray } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/empty-state";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export const metadata: Metadata = {
  title: "Orders & downloads",
  robots: { index: false },
};

export default async function OrdersPage() {
  const session = await auth();
  const userId = session!.user.id;

  const [entitlements, orders] = await Promise.all([
    prisma.entitlement.findMany({
      where: { userId },
      include: { product: { include: { versions: { orderBy: { releasedAt: "desc" }, take: 1 } } } },
      orderBy: { createdAt: "desc" },
    }),
    prisma.order.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
      include: { items: true },
    }),
  ]);

  return (
    <div className="flex flex-col gap-12">
      <section>
        <h2 className="mb-4 font-heading text-sm font-medium text-foreground">Your downloads</h2>

        {entitlements.length === 0 ? (
          <EmptyState
            icon={PackageOpen}
            title="No downloads yet"
            description="Once you purchase a template, it'll unlock here with a secure download link."
            action={<Button render={<Link href="/catalog" />}>Browse templates</Button>}
          />
        ) : (
          <ul className="flex flex-col gap-3">
            {entitlements.map((entitlement) => {
              const version = entitlement.product.versions[0];
              const formats = parseJsonArray(entitlement.product.formats);
              const downloadUrl = version
                ? `/api/download/${createDownloadToken(entitlement.id)}`
                : null;

              return (
                <li
                  key={entitlement.id}
                  className="flex flex-col gap-3 rounded-lg border border-border bg-card p-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="min-w-0">
                    <Link
                      href={`/product/${entitlement.product.slug}`}
                      className="font-heading text-sm font-medium text-foreground hover:text-brand-accent"
                    >
                      {entitlement.product.title}
                    </Link>
                    <div className="mt-1 flex flex-wrap items-center gap-1.5">
                      {formats.map((f) => (
                        <span
                          key={f}
                          className="rounded border border-border px-1.5 py-0.5 font-mono text-[10px] tracking-wide text-muted-foreground uppercase"
                        >
                          {f.replace(".", "")}
                        </span>
                      ))}
                      {version && (
                        <Badge variant="label" className="border-0">
                          v{version.version}
                        </Badge>
                      )}
                    </div>
                  </div>

                  {downloadUrl ? (
                    <Button render={<Link href={downloadUrl} />} className="shrink-0">
                      <Download aria-hidden className="size-4" />
                      Download
                    </Button>
                  ) : (
                    <Button disabled className="shrink-0">
                      File unavailable
                    </Button>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </section>

      <section>
        <h2 className="mb-4 font-heading text-sm font-medium text-foreground">Order history</h2>

        {orders.length === 0 ? (
          <p className="text-sm text-muted-foreground">No orders yet.</p>
        ) : (
          <div className="overflow-x-auto rounded-lg border border-border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Order</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Items</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Total</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {orders.map((order) => (
                  <TableRow key={order.id}>
                    <TableCell className="font-mono text-xs">{order.id.slice(0, 10)}…</TableCell>
                    <TableCell className="text-muted-foreground">{formatDate(order.createdAt)}</TableCell>
                    <TableCell className="text-muted-foreground">{order.items.length}</TableCell>
                    <TableCell>
                      <Badge variant={order.status === "PAID" ? "soft" : "outline"}>
                        {order.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right font-medium text-foreground">
                      {formatPrice(order.totalCents)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </section>
    </div>
  );
}
