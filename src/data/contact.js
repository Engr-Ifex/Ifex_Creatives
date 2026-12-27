// Country code first, digits only, as WhatsApp links need it.
const whatsappNumber = "2347026211473";

export const whatsappLink = (message) =>
  `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
