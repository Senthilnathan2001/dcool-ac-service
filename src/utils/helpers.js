import { companyDetails } from "../data/company";

/**
 * Formats a phone number for UI display
 * @param {string} phone
 * @returns {string} Formatted phone number
 */
export const formatPhone = (phone) => {
  if (!phone) return "";
  // E.g. "+919443567890" -> "+91 94435 67890"
  if (phone.startsWith("+91") && phone.length === 13) {
    return `+91 ${phone.slice(3, 8)} ${phone.slice(8)}`;
  }
  return phone;
};

/**
 * Smoothly scrolls the window to the top
 */
export const scrollTop = () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
};

/**
 * Opens WhatsApp chat with a custom prefilled message
 * @param {string} [message]
 */
export const openWhatsApp = (message = "Hi D Cool Service, I would like to book a doorstep appliance service.") => {
  const whatsappUrl = `https://wa.me/${companyDetails.phoneRaw.replace("+", "")}?text=${encodeURIComponent(message)}`;
  window.open(whatsappUrl, "_blank", "noopener,noreferrer");
};

/**
 * Directs the browser to dial the company phone number
 */
export const callNow = () => {
  window.location.href = `tel:${companyDetails.phoneRaw}`;
};
