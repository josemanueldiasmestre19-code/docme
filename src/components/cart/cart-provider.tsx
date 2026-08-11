"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import type { CartLine } from "@/lib/cart-types";
import {
  addToServerCart,
  clearServerCart,
  fetchServerCart,
  removeFromServerCart,
  setServerCartQuantity,
} from "@/lib/actions/cart";

const STORAGE_KEY = "docforge:cart";

type CartContextValue = {
  items: CartLine[];
  addItem: (item: Omit<CartLine, "quantity">, quantity?: number) => void;
  removeItem: (productId: string) => void;
  setQuantity: (productId: string, quantity: number) => void;
  clear: () => void;
  subtotalCents: number;
  count: number;
  isHydrated: boolean;
};

const CartContext = createContext<CartContextValue | null>(null);

function mergeCarts(server: CartLine[], local: CartLine[]): CartLine[] {
  const map = new Map<string, CartLine>();
  for (const line of server) map.set(line.productId, line);
  for (const line of local) {
    const existing = map.get(line.productId);
    map.set(
      line.productId,
      existing ? { ...existing, quantity: existing.quantity + line.quantity } : line
    );
  }
  return Array.from(map.values());
}

function readLocalCart(): CartLine[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as CartLine[]) : [];
  } catch {
    return [];
  }
}

export function CartProvider({
  children,
  isSignedIn,
}: {
  children: React.ReactNode;
  isSignedIn: boolean;
}) {
  const [items, setItems] = useState<CartLine[]>([]);
  const [isHydrated, setIsHydrated] = useState(false);
  const hydratedRef = useRef(false);

  useEffect(() => {
    let cancelled = false;

    async function hydrate() {
      const local = readLocalCart();

      if (isSignedIn) {
        const server = await fetchServerCart();
        const merged = mergeCarts(server, local);
        if (cancelled) return;
        setItems(merged);
        if (local.length) {
          await Promise.all(
            local.map((line) => addToServerCart(line.productId, line.quantity))
          );
          window.localStorage.removeItem(STORAGE_KEY);
        }
      } else if (!cancelled) {
        setItems(local);
      }

      if (!cancelled) {
        hydratedRef.current = true;
        setIsHydrated(true);
      }
    }

    void hydrate();
    return () => {
      cancelled = true;
    };
  }, [isSignedIn]);

  useEffect(() => {
    if (!hydratedRef.current || isSignedIn) return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items, isSignedIn]);

  const addItem = useCallback(
    (item: Omit<CartLine, "quantity">, quantity = 1) => {
      setItems((prev) => {
        const existing = prev.find((l) => l.productId === item.productId);
        if (existing) {
          return prev.map((l) =>
            l.productId === item.productId ? { ...l, quantity: l.quantity + quantity } : l
          );
        }
        return [...prev, { ...item, quantity }];
      });
      if (isSignedIn) void addToServerCart(item.productId, quantity);
    },
    [isSignedIn]
  );

  const removeItem = useCallback(
    (productId: string) => {
      setItems((prev) => prev.filter((l) => l.productId !== productId));
      if (isSignedIn) void removeFromServerCart(productId);
    },
    [isSignedIn]
  );

  const setQuantity = useCallback(
    (productId: string, quantity: number) => {
      setItems((prev) =>
        quantity <= 0
          ? prev.filter((l) => l.productId !== productId)
          : prev.map((l) => (l.productId === productId ? { ...l, quantity } : l))
      );
      if (isSignedIn) void setServerCartQuantity(productId, quantity);
    },
    [isSignedIn]
  );

  const clear = useCallback(() => {
    setItems([]);
    if (isSignedIn) {
      void clearServerCart();
    } else if (typeof window !== "undefined") {
      window.localStorage.removeItem(STORAGE_KEY);
    }
  }, [isSignedIn]);

  const subtotalCents = useMemo(
    () => items.reduce((sum, l) => sum + l.priceCents * l.quantity, 0),
    [items]
  );
  const count = useMemo(() => items.reduce((sum, l) => sum + l.quantity, 0), [items]);

  const value = useMemo(
    () => ({ items, addItem, removeItem, setQuantity, clear, subtotalCents, count, isHydrated }),
    [items, addItem, removeItem, setQuantity, clear, subtotalCents, count, isHydrated]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within a CartProvider");
  return ctx;
}
