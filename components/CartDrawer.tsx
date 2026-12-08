"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Minus, Plus, Trash2, X, MessageCircle } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatINR } from "@/lib/format";
import { getThumb } from "@/lib/products";
import { generateWhatsAppLink } from "@/lib/whatsapp";
import SafeImage from "./SafeImage";

export default function CartDrawer() {
  const { items, total, isOpen, closeCart, setQty, removeItem, clear } = useCart();
  const closeRef = useRef<HTMLButtonElement>(null);
  const [confirming, setConfirming] = useState(false);

  // While open: Escape closes, the page behind cannot scroll, focus moves into the drawer.
    useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeCart();
    document.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
      setConfirming(false); // resets the "Remove all items?" step when the cart closes
    };
  }, [isOpen, closeCart]);

  return (
    <>
      <div
        onClick={closeCart}
        aria-hidden="true"
        className={`fixed inset-0 z-50 bg-black/60 transition-opacity duration-[250ms] ${isOpen ? "opacity-100" : "pointer-events-none opacity-0"}`}
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
        inert={!isOpen}
        className={`fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col border-l border-line bg-card transition-transform duration-[250ms] ease-out ${isOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="flex items-center justify-between border-b border-line p-4">
          <h2 className="font-heading text-xl text-fg">Your cart</h2>
          <button ref={closeRef} type="button" onClick={closeCart} aria-label="Close cart" className="rounded p-1 hover:text-gold">
            <X size={22} aria-hidden="true" />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex-1 p-6">
            <p>Your cart is empty.</p>
            <Link href="/products" onClick={closeCart} className="mt-4 inline-block text-gold hover:underline">Browse products</Link>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-line overflow-y-auto overscroll-contain px-4">
              {items.map((item) => {
                const thumb = getThumb(item.id);
                return (
                  <li key={item.id} className="flex gap-3 py-4">
                    <div className="relative h-[72px] w-[72px] shrink-0 overflow-hidden rounded-xl bg-bg">
                      {thumb && <SafeImage src={thumb} alt="" fill sizes="72px" className="object-cover" />}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex justify-between gap-3">
                        <p className="font-medium text-fg">{item.name}</p>
                        <p className="font-bold text-gold">{formatINR(item.price * item.qty)}</p>
                      </div>
                      <p className="text-sm text-dim">{formatINR(item.price)} each</p>
                      <div className="mt-2 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <button type="button" onClick={() => setQty(item.id, item.qty - 1)} aria-label={`Decrease quantity of ${item.name}`} className="flex h-8 w-8 items-center justify-center rounded-full border border-line hover:text-gold">
                            <Minus size={14} aria-hidden="true" />
                          </button>
                          <span className="w-6 text-center text-fg" aria-live="polite">{item.qty}</span>
                          <button type="button" onClick={() => setQty(item.id, item.qty + 1)} aria-label={`Increase quantity of ${item.name}`} className="flex h-8 w-8 items-center justify-center rounded-full border border-line hover:text-gold">
                            <Plus size={14} aria-hidden="true" />
                          </button>
                        </div>
                        <button type="button" onClick={() => removeItem(item.id)} aria-label={`Remove ${item.name}`} className="p-2 text-dim hover:text-gold">
                          <Trash2 size={16} aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>

            <div className="border-t border-line p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
              <div className="mb-4">
                {confirming ? (
                  <div className="flex items-center gap-4 text-sm">
                    <span>Remove all items?</span>
                    <button type="button" onClick={() => { clear(); setConfirming(false); }} className="font-semibold text-gold hover:underline">Yes, clear</button>
                    <button type="button" onClick={() => setConfirming(false)} className="hover:text-fg">Cancel</button>
                  </div>
                ) : (
                  <button type="button" onClick={() => setConfirming(true)} className="flex items-center gap-1.5 text-sm hover:text-gold">
                    <Trash2 size={14} aria-hidden="true" /> Clear cart
                  </button>
                )}
              </div>

              <div className="mb-4 flex justify-between text-lg">
                <span className="text-fg">Total</span>
                <span className="font-bold text-gold">{formatINR(total)}</span>
              </div>
              <a href={generateWhatsAppLink(items, total)} target="_blank" rel="noopener noreferrer" className="btn btn-primary w-full">
                <MessageCircle size={18} aria-hidden="true" /> Checkout via WhatsApp
              </a>
              <p className="mt-3 text-center text-xs">We confirm your order on WhatsApp before payment</p>
            </div>
          </>
        )}
      </aside>
    </>
  );
}