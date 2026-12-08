import { Check } from "lucide-react";
import SafeImage from "./SafeImage";

const POINTS = ["Small batch", "Checked before shipping", "Ask us on WhatsApp before you pay"];

export default function AboutSection() {
  return (
    <section id="about" aria-labelledby="about-title" className="border-y border-line bg-card">
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-12 md:grid-cols-2 md:gap-12 md:py-[72px]">
        <div>
          <p className="label">Our Story</p>
          <h2 id="about-title" className="heading mt-3">Made With Care</h2>
          <p className="mt-6">
            VGlow Cosmetics sells four products: a face wash, a whitening cream, a lip balm and a perfume. We keep the range small so each product gets proper attention.
          </p>
          <p className="mt-4">
            Every order is checked before it ships. To order, add products to your cart and send the order on WhatsApp. We confirm it with you first, and you pay on delivery.
          </p>
          <ul className="mt-6 space-y-3">
            {POINTS.map((p) => (
              <li key={p} className="flex items-center gap-3 text-fg">
                <Check size={18} className="shrink-0 text-gold" aria-hidden="true" />
                {p}
              </li>
            ))}
          </ul>
        </div>

        {/* Three different photos: product, ingredients, hands making */}
        <div className="grid grid-cols-2 gap-3">
          <div className="relative col-span-2 aspect-[4/3] overflow-hidden rounded-2xl bg-bg">
            <SafeImage src="/images/about-product.jpg" alt="V Glow products" fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover" />
          </div>
          <div className="relative aspect-square overflow-hidden rounded-2xl bg-bg">
            <SafeImage src="/images/about-ingredients.jpg" alt="Ingredients used in V Glow products" fill sizes="(min-width:768px) 25vw, 50vw" className="object-cover" />
          </div>
          <div className="relative aspect-square overflow-hidden rounded-2xl bg-bg">
            <SafeImage src="/images/about-making.jpg" alt="Hands preparing a V Glow product" fill sizes="(min-width:768px) 25vw, 50vw" className="object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
}