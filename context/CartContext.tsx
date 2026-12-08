"use client";

import {
  createContext, useCallback, useContext, useEffect, useMemo, useRef, useState,
  type ReactNode,
} from "react";
import { PRODUCT_MAP } from "@/lib/products";
import type { CartItem } from "@/lib/whatsapp";

const STORAGE_KEY = "vglow-cart-v1";
const MAX_QTY = 10;

type Line = { id: string; qty: number };
type ToastState = { id: number; text: string } | null;

type CartContextValue = {
  items: CartItem[];
  count: number;
  total: number;
  isOpen: boolean;
  hydrated: boolean;
  toast: ToastState;
  addItem: (id: string, qty?: number) => void;
  setQty: (id: string, qty: number) => void;
  removeItem: (id: string) => void;
  clear: () => void;
  openCart: () => void;
  closeCart: () => void;
  dismissToast: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

/** Never trust localStorage: keep only known product IDs and sane quantities. */
function sanitize(raw: unknown): Line[] {
  if (!Array.isArray(raw)) return [];
  const out: Line[] = [];
  for (const l of raw) {
    if (
      l && typeof l === "object" &&
      typeof (l as Line).id === "string" &&
      PRODUCT_MAP.has((l as Line).id) &&
      Number.isInteger((l as Line).qty) && (l as Line).qty > 0 &&
      !out.some((o) => o.id === (l as Line).id)
    ) {
      out.push({ id: (l as Line).id, qty: Math.min((l as Line).qty, MAX_QTY) });
    }
  }
  return out;
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<Line[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const [toast, setToast] = useState<ToastState>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) setLines(sanitize(JSON.parse(saved)));
    } catch {
      /* corrupt or blocked storage: start with an empty cart */
    }
    setHydrated(true);
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
    } catch {
      /* storage full or blocked: cart still works for this session */
    }
  }, [lines, hydrated]);

  const dismissToast = useCallback(() => setToast(null), []);

  const showToast = useCallback((text: string) => {
    if (timer.current) clearTimeout(timer.current);
    setToast({ id: Date.now(), text });
    timer.current = setTimeout(() => setToast(null), 3000);
  }, []);

  // Adds to the cart and shows a small message. It does NOT open the cart.
  const addItem = useCallback(
    (id: string, qty = 1) => {
      const product = PRODUCT_MAP.get(id);
      if (!product) return;
      setLines((prev) => {
        const found = prev.find((l) => l.id === id);
        if (!found) return [...prev, { id, qty: Math.min(qty, MAX_QTY) }];
        return prev.map((l) => (l.id === id ? { ...l, qty: Math.min(l.qty + qty, MAX_QTY) } : l));
      });
      showToast(`${product.name} added to cart`);
    },
    [showToast],
  );

  const setQty = useCallback((id: string, qty: number) => {
    setLines((prev) =>
      qty <= 0
        ? prev.filter((l) => l.id !== id)
        : prev.map((l) => (l.id === id ? { ...l, qty: Math.min(qty, MAX_QTY) } : l)),
    );
  }, []);

  const removeItem = useCallback((id: string) => setLines((p) => p.filter((l) => l.id !== id)), []);
  const clear = useCallback(() => setLines([]), []);
  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);

  // Names and prices always come from the catalogue, never from storage.
  const items = useMemo<CartItem[]>(
    () =>
      lines.flatMap((l) => {
        const p = PRODUCT_MAP.get(l.id);
        return p ? [{ id: p.id, name: p.name, price: p.price, qty: l.qty }] : [];
      }),
    [lines],
  );
  const count = useMemo(() => items.reduce((n, i) => n + i.qty, 0), [items]);
  const total = useMemo(() => items.reduce((n, i) => n + i.price * i.qty, 0), [items]);

  const value = useMemo(
    () => ({
      items, count, total, isOpen, hydrated, toast,
      addItem, setQty, removeItem, clear, openCart, closeCart, dismissToast,
    }),
    [items, count, total, isOpen, hydrated, toast, addItem, setQty, removeItem, clear, openCart, closeCart, dismissToast],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside <CartProvider>");
  return ctx;
}