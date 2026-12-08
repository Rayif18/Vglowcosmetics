"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check } from "lucide-react";
import { useCart } from "@/context/CartContext";

/** Small confirmation shown after "Add to cart". The cart itself stays closed. */
export default function Toast() {
  const { toast, openCart, dismissToast } = useCart();

  return (
    <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-24 z-[55] flex justify-center px-4">
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-auto flex items-center gap-3 rounded-full border border-gold/40 bg-card px-4 py-2.5 text-sm shadow-xl"
          >
            <Check size={16} className="text-gold" aria-hidden="true" />
            <span>{toast.text}</span>
            <button
              type="button"
              onClick={() => { dismissToast(); openCart(); }}
              className="font-semibold text-gold hover:underline"
            >
              View cart
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}