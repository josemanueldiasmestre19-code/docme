import { prisma } from "@/lib/prisma";
import { stripe } from "@/lib/stripe";

/**
 * Idempotent: safe to call from the Stripe webhook (source of truth) and,
 * as a local-dev fallback when no webhook listener is running, from the
 * success page. Both call paths converge here so order creation only
 * happens once, keyed on stripeSessionId.
 */
export async function fulfillCheckoutSession(stripeSessionId: string) {
  const existingOrder = await prisma.order.findUnique({
    where: { stripeSessionId },
    include: { items: true },
  });
  if (existingOrder) return existingOrder;

  const session = await stripe.checkout.sessions.retrieve(stripeSessionId);
  if (session.payment_status !== "paid") return null;

  const userId = session.metadata?.userId;
  if (!userId) return null;

  const lineItems = await stripe.checkout.sessions.listLineItems(stripeSessionId, {
    expand: ["data.price.product"],
  });

  const orderItemsData: {
    productId: string;
    priceCents: number;
    titleAtSale: string;
  }[] = [];

  for (const line of lineItems.data) {
    const product = line.price?.product;
    if (!product || typeof product === "string" || product.deleted) continue;
    const productId = product.metadata?.productId;
    if (!productId) continue;

    const quantity = line.quantity ?? 1;
    const unitAmount = line.price?.unit_amount ?? 0;
    for (let i = 0; i < quantity; i++) {
      orderItemsData.push({
        productId,
        priceCents: unitAmount,
        titleAtSale: product.name,
      });
    }
  }

  if (orderItemsData.length === 0) return null;

  const versionByProduct = new Map<string, string>();
  for (const item of orderItemsData) {
    if (versionByProduct.has(item.productId)) continue;
    const latestVersion = await prisma.productVersion.findFirst({
      where: { productId: item.productId },
      orderBy: { releasedAt: "desc" },
    });
    if (latestVersion) versionByProduct.set(item.productId, latestVersion.id);
  }

  const order = await prisma.order.create({
    data: {
      userId,
      stripeSessionId,
      totalCents: session.amount_total ?? 0,
      status: "PAID",
      items: {
        create: orderItemsData.map((item) => ({
          productId: item.productId,
          versionId: versionByProduct.get(item.productId),
          priceCents: item.priceCents,
          titleAtSale: item.titleAtSale,
        })),
      },
    },
  });

  const uniqueProductIds = Array.from(new Set(orderItemsData.map((i) => i.productId)));
  for (const productId of uniqueProductIds) {
    await prisma.entitlement.upsert({
      where: { userId_productId: { userId, productId } },
      update: {},
      create: { userId, productId, orderId: order.id },
    });
  }

  await prisma.cartItem.deleteMany({ where: { userId } });

  return order;
}
