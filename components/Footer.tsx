import Image from "next/image";
import Link from "next/link";
import {  MapPin, Phone } from "lucide-react";
import { SITE } from "@/lib/site";

const LINKS = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products" },
  { label: "About", href: "/#about" },
  { label: "Reviews", href: "/#reviews" },
  { label: "Contact", href: "/#contact" },
];

function InstagramIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer id="contact" className="border-t border-line bg-card">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-3 md:py-[72px]">
        <div>
          <Image src="/images/logo.png" alt="VGlow Cosmetics" width={800} height={282} className="h-6 w-auto" />
          <p className="mt-4 max-w-xs text-[15px] text-white">Everyday skincare, ordered directly on WhatsApp.</p>
        </div>

        <nav aria-label="Footer">
          <h2 className="font-heading text-lg text-fg">Quick Links</h2>
          <ul className="mt-3 flex flex-col gap-3">
            {LINKS.map((l) => (
              <li key={l.label}>
                <Link href={l.href} className="flex min-h-11 items-center hover:text-gold">{l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-heading text-lg text-fg">Contact</h2>
          <ul className="mt-3 space-y-3">
            <li className="flex min-h-11 items-center gap-3"><MapPin size={16} className="shrink-0 text-gold" aria-hidden="true" />{SITE.location}</li>
            <li><a href={`tel:${SITE.phoneTel}`} className="flex min-h-11 items-center gap-3 hover:text-gold"><Phone size={16} className="shrink-0 text-gold" aria-hidden="true" />{SITE.phoneDisplay}</a></li>
            <li>
              <a href={SITE.instagramUrl} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center gap-3 hover:text-gold">
                <span className="text-gold"><InstagramIcon /></span>@{SITE.instagramHandle}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <p className="border-t border-line py-5 text-center text-[12px] text-dim">© 2026 VGlow Cosmetics</p>
    </footer>
  );
}