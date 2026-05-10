// WhatsApp helper utilities

export const WA_NUMBER = '919530154314';
export const WA_NUMBER_DISPLAY = '+91 95301 54314';
export const WA_NUMBER_ALT = '09460708781';
export const STORE_ADDRESS = 'Shop No. 4, Near Ramnagar Metro Station, Opp. Zudio Showroom, Sodala, Jaipur, Rajasthan 302029';
export const MAPS_URL = 'https://maps.app.goo.gl/F5EXzKoVKd5dUSnp6';
export const IG_URL = 'https://instagram.com/agarwal.clothstore';

/** Opens WhatsApp with a prefilled message */
export function openWhatsApp(message: string) {
  const encoded = encodeURIComponent(message);
  window.open(`https://wa.me/${WA_NUMBER}?text=${encoded}`, '_blank');
}

/** Generate a "Buy this product" WhatsApp message */
export function productWhatsAppMessage(name: string, size: string, price: number): string {
  return `Hi! I'd like to order the *${name}* (Size: ${size}) priced at ₹${price} from Agarwal Cloth Store. Please confirm availability and delivery details. 🙏`;
}

/** Generate a cart/checkout WhatsApp message */
export function cartWhatsAppMessage(
  items: Array<{ name: string; size: string; quantity: number; price: number }>,
  total: number
): string {
  const lines = items.map(
    i => `• ${i.name} | Size: ${i.size} | Qty: ${i.quantity} | ₹${i.price * i.quantity}`
  );
  return `Hi! I'd like to place an order from Agarwal Cloth Store:\n\n${lines.join('\n')}\n\n*Total: ₹${total}*\n\nPlease confirm and share delivery details. 🙏`;
}

/** General enquiry message */
export function generalEnquiryMessage(): string {
  return `Hi! I'm interested in your collection at Agarwal Cloth Store. Can you please help me?`;
}
