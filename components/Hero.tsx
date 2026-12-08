import Link from "next/link";
import SafeImage from "./SafeImage";
import Reveal from "./Reveal";

export default function Hero() {
  return (
    <section className="relative isolate flex min-h-[78vh] items-center overflow-hidden bg-card">
      {/* Static photo: /public/images/hero.jpg (2400x1200, product on the right) */}
      <SafeImage
        src="/images/hero.jpg"
        alt="V Glow products on a dark surface"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-black/35" aria-hidden="true" />
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_45%,rgba(201,168,106,0.2),transparent_60%)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto w-full max-w-6xl px-4 py-12">
        <Reveal>
          <h1 className="heading max-w-2xl">Skincare made simple, results you can see</h1>
        </Reveal>
        <Reveal delay={0.05}>
          <p className="mt-4 max-w-md">
            Face wash, whitening cream, lip balm and perfume. Choose what you need and order in a minute on WhatsApp.
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/products" className="btn btn-primary">View Products</Link>
            <Link href="/#about" className="btn btn-outline">Our Story</Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}