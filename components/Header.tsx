"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, MessageCircle, ShoppingBag, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { SITE } from "@/lib/site";

// "/#about" style links work from any page because those sections live on the home page.
const LINKS = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products" },
  { label: "About", href: "/#about" },
  { label: "Reviews", href: "/#reviews" },
  { label: "Contact", href: "/#contact" },
];

const HELP_LINK = `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent("Hello VGlow Cosmetics! I have a question.")}`;

export default function Header() {
  const { count, hydrated, openCart } = useCart();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const close = () => setOpen(false);

  // While the mobile menu is open: Escape closes it, page scroll is locked, focus moves inside.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) =>
    href === "/products" ? pathname.startsWith("/products") : pathname === href;

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-line bg-bg/80 backdrop-blur-md">
        {/* Mobile: menu | logo | cart (grid). Desktop: logo | links | cart (flex). */}
        <div className="mx-auto grid max-w-6xl grid-cols-[1fr_auto_1fr] items-center px-4 h-14 md:flex md:justify-between md:gap-8">
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            aria-expanded={open}
            className="-ml-2 flex h-11 w-11 items-center justify-center justify-self-start rounded-full hover:text-gold md:hidden"
          >
            <Menu size={24} aria-hidden="true" />
          </button>

          <Link href="/" aria-label="VGlow Cosmetics home" className="justify-self-center">
            <Image src="/images/logo.png" alt="VGlow Cosmetics" width={800} height={282} priority className="h-10 w-auto" />
          </Link>

          {/* Desktop links */}
          <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
            {LINKS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={`text-sm transition-colors hover:text-gold ${isActive(item.href) ? "text-gold" : "text-muted"}`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <button
            type="button"
            onClick={openCart}
            aria-label={`Open cart, ${hydrated ? count : 0} items`}
            className="relative -mr-2 flex h-11 w-11 items-center justify-center justify-self-end rounded-full hover:text-gold"
          >
            <ShoppingBag size={22} aria-hidden="true" />
            {hydrated && count > 0 && (
              <motion.span
                key={count}
                initial={{ scale: 0.6 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 500, damping: 25 }}
                className="absolute right-0.5 top-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-gold px-1 text-[11px] font-semibold text-black"
              >
                {count}
              </motion.span>
            )}
          </button>
        </div>
      </header>

      {/* Mobile menu. Kept outside <header> because the header's blur would break position:fixed. */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              key="overlay"
              onClick={close}
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-50 bg-black/70 md:hidden"
            />
            <motion.aside
              key="panel"
              role="dialog"
              aria-modal="true"
              aria-label="Menu"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="fixed left-0 top-0 z-50 flex h-full w-[85%] max-w-sm flex-col border-r border-line bg-card md:hidden"
            >
              <div className="flex items-center justify-between border-b border-line px-4 py-3">
                <Image src="/images/logo.png" alt="VGlow Cosmetics" width={800} height={282} className="h-9 w-auto" />
                <button
                  ref={closeRef}
                  type="button"
                  onClick={close}
                  aria-label="Close menu"
                  className="-mr-2 flex h-11 w-11 items-center justify-center rounded-full hover:text-gold"
                >
                  <X size={22} aria-hidden="true" />
                </button>
              </div>

              <nav aria-label="Mobile menu" className="flex-1 overflow-y-auto px-4 py-4">
                <ul>
                  {LINKS.map((item) => (
                    <li key={item.label} className="border-b border-line/60 last:border-0">
                      <Link
                        href={item.href}
                        onClick={close}
                        aria-current={isActive(item.href) ? "page" : undefined}
                        className={`block py-4 font-heading text-2xl hover:text-gold ${isActive(item.href) ? "text-gold" : "text-fg"}`}
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="border-t border-line p-4">
                <p className="text-sm text-muted">Need help choosing a product?</p>
                <a
                  href={HELP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-2 text-sm hover:text-gold"
                >
                  <MessageCircle size={16} className="text-gold" aria-hidden="true" />
                  Message us on WhatsApp
                </a>
                <p className="mt-1 text-xs text-muted">{SITE.phoneDisplay}</p>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}