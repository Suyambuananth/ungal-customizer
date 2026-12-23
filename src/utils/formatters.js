export function formatPrice(amount, currency = '₹') {
  return `${currency}${Number(amount).toLocaleString('en-IN')}`;
}

export function clamp(val, min, max) {
  return Math.min(Math.max(val, min), max);
}

export function buildWhatsAppLink(phone, message) {
  const cleanPhone = String(phone).replace(/[^0-9]/g, '');
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}
