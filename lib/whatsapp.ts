/** wa.me link for a phone number and an optional first message; "" when there is no number. */
export function whatsappLink(number: string, message: string): string {
  const digits = number.replace(/\D/g, "");
  if (!digits) return "";
  const text = message.trim();
  return `https://wa.me/${digits}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
}
