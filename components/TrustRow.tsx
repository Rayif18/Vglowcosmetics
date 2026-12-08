import { MessageCircle, RotateCcw, Truck, Wallet } from "lucide-react";

const ITEMS = [
  { icon: Wallet, text: "COD Available" },
  { icon: Truck, text: "All India 3-5 Days" },
  { icon: RotateCcw, text: "7 Days Easy Return" },
  { icon: MessageCircle, text: "No Login Needed" },
];

export default function TrustRow() {
  return (
    <section aria-label="Order information" className="border-y border-line bg-card">
      <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-y-5 px-4 py-6 md:grid-cols-4">
        {ITEMS.map(({ icon: Icon, text }) => (
          <li key={text} className="flex flex-col items-center gap-2 text-center text-[12px] text-fg">
            <Icon size={22} className="text-gold" aria-hidden="true" />
            {text}
          </li>
        ))}
      </ul>
    </section>
  );
}