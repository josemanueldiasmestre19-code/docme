"use server";

import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import type { CartLine } from "@/lib/cart-types";

async function requireUserId() {
  const session = await auth();
  if (!session?.user?.id) throw new Error("Not signed in");
  return session.user.id;
}

export async function fetchServerCart(): Promise<CartLine[]> {
  const session = await auth();
  if (!session?.user?.id) return [];

  const items = await prisma.cartItem.findMany({
    where: { userId: session.user.id },
    include: { product: true },
    orderBy: { createdAt: "asc" },
  });

  return items.map((item) => ({
    productId: item.productId,
    slug: item.product.slug,
    title: item.product.title,
    priceCents: item.product.priceCents,
    formats: JSON.parse(item.product.formats) as string[],
    quantity: item.quantity,
  }));
}

export async function addToServerCart(productId: string, quantity: number) {
  const userId = await requireUserId();
  await prisma.cartItem.upsert({
    where: { userId_productId: { userId, productId } },
    update: { quantity: { increment: quantity } },
    create: { userId, productId, quantity },
  });
}

export async function setServerCartQuantity(productId: string, quantity: number) {
  const userId = await requireUserId();
  if (quantity <= 0) {
    await prisma.cartItem.deleteMany({ where: { userId, productId } });
    return;
  }
  await prisma.cartItem.upsert({
    where: { userId_productId: { userId, productId } },
    update: { quantity },
    create: { userId, productId, quantity },
  });
}

export async function removeFromServerCart(productId: string) {
  const userId = await requireUserId();
  await prisma.cartItem.deleteMany({ where: { userId, productId } });
}

export async function clearServerCart() {
  const userId = await requireUserId();
  await prisma.cartItem.deleteMany({ where: { userId } });
}
