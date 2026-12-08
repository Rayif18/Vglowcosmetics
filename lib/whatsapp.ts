import { SITE } from "./site";

export type CartItem = {
  id: string;
  name: string;
  price: number; // unit price
  qty: number;
};

/**
 * Builds the WhatsApp order link.
 * Each line shows the line total (unit price x qty) so lines add up to Total.
 * encodeURIComponent turns every line break into %0A and ₹ into %E2%82%B9.
 */
export function generateWhatsAppLink(cartItems: CartItem[], total: number): string {
  const lines = cartItems.map(
    (item, i) => `${i + 1}. ${item.name} x${item.qty} - ₹${item.price * item.qty}`,
  );

  const message =
    `Hello VGlow Cosmetics! I would like to place an order:\n\n` +
    `${lines.join("\n")}\n\n` +
    `Total: ₹${total}\n\n` +
    `Please confirm my order.`;

  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
