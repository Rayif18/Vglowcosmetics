import Accordion from "./Accordion";

const FAQS = [
  { title: "How to order?", content: "Add products to your cart, tap Checkout via WhatsApp and send the message. We confirm your order, and you pay on delivery." },
  { title: "Is COD available?", content: "Yes. Cash on Delivery is available. You can also pay by UPI." },
  { title: "How long does delivery take?", content: "3-5 days, all India." },
];

export default function FAQ() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="mx-auto max-w-3xl px-4 pb-12 md:pb-[72px]">
      <h2 id="faq-title" className="heading">FAQ</h2>
      <div className="mt-3 h-0.5 w-10 bg-gold" aria-hidden="true" />
      <div className="mt-6"><Accordion items={FAQS} /></div>
    </section>
  );
}