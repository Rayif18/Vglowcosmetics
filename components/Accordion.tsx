"use client";

import { useId, useState, type ReactNode  } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus } from "lucide-react";

export type AccordionItem = { title: string; content: ReactNode; defaultOpen?: boolean };

export default function Accordion({ items }: { items: AccordionItem[] }) {
  const uid = useId();
  const [open, setOpen] = useState<Set<number>>(
    () => new Set(items.flatMap((it, i) => (it.defaultOpen ? [i] : []))),
  );
  const toggle = (i: number) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });

  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((it, i) => {
        const isOpen = open.has(i);
        const panelId = `${uid}-${i}`;
        return (
          <div key={it.title}>
            <button
              type="button"
              onClick={() => toggle(i)}
              aria-expanded={isOpen}
              aria-controls={panelId}
              className="flex min-h-12 w-full items-center justify-between gap-4 py-4 text-left font-medium text-fg"
            >
              {it.title}
              {isOpen
                ? <Minus size={20} className="shrink-0 text-gold" aria-hidden="true" />
                : <Plus size={20} className="shrink-0 text-gold" aria-hidden="true" />}
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="overflow-hidden"
                >
                  <div className="pb-4">{it.content}</div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}