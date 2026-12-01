/**
 * Single source of truth for business details, navigation and page content.
 * Edit this file to update text, contact details or photos across the site.
 *
 * Contact details follow the printed PAP visiting card.
 */

export const business = {
  name: "Padaivetti Amman Printers",
  shortName: "PAP",
  tagline: "Your Ideas, Printed to Perfection.",
  category: "Wholesale & Retail Stationery | Offset Printing",
  proprietor: "Hirishraj.B",
  phoneDisplay: "+91 87540 89068",
  phoneE164: "+918754089068",
  whatsappNumber: "918754089068",
  email: "padaivettiammanprinters2025@gmail.com",
  gstin: "33ABGFP8890E1ZY",
  address: {
    line1: "No. 46C, Nehruji Street",
    line2: "Shastri Nagar",
    city: "Erode",
    postalCode: "638002",
    region: "Tamil Nadu",
    country: "India",
  },
  description:
    "Offset & digital printing, customized diaries, corporate gifts and wholesale & retail stationery in Erode, Tamil Nadu.",
} as const;

export const fullAddress = `${business.address.line1}, ${business.address.line2}, ${business.address.city} – ${business.address.postalCode}, ${business.address.region}, ${business.address.country}`;

const mapsQuery = encodeURIComponent(
  `${business.name}, ${business.address.line1}, ${business.address.line2}, ${business.address.city} ${business.address.postalCode}`,
);

export const links = {
  tel: `tel:${business.phoneE164}`,
  mailto: `mailto:${business.email}?subject=${encodeURIComponent("Printing enquiry")}`,
  whatsapp: `https://wa.me/${business.whatsappNumber}?text=${encodeURIComponent(
    "Hello Padaivetti Amman Printers, I would like a quote for a printing order.",
  )}`,
  maps: `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`,
  mapsEmbed: `https://www.google.com/maps?q=${mapsQuery}&output=embed`,
};

export const whatsappWith = (message: string) =>
  `https://wa.me/${business.whatsappNumber}?text=${encodeURIComponent(message)}`;

export const navLinks = [
  { id: "work", label: "Work" },
  { id: "services", label: "Services" },
  { id: "how-it-works", label: "How it works" },
  { id: "contact", label: "Contact" },
] as const;

/**
 * Photography. Unsplash images are used as placeholders for real PAP work.
 * To use your own photos, drop them in /public/images and change `src`
 * to e.g. "/images/business-cards.jpg".
 */
const unsplash = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1800&q=80`;

export const photos = {
  press: {
    src: unsplash("photo-1414357809080-e19d8f805245"),
    alt: "Heidelberg offset printing press in a print workshop",
  },
  diaries: {
    src: "/images/work-diaries.jpg",
    alt: "Stack of leather-bound customized diaries in assorted colours",
  },
  gift: {
    src: "/images/work-gifts.jpg",
    alt: "Black and white gift box tied with a ribbon",
  },
  businessCards: {
    src: "/images/work-cards.jpg",
    alt: "Stack of premium printed business cards",
  },
  brochure: {
    src: "/images/work-brochures.jpg",
    alt: "Folded printed brochure on a wooden table",
  },
  swatches: {
    src: "/images/work-offset.jpg",
    alt: "Colour swatch fan deck used for matching offset print colours",
  },
  stationery: {
    src: "/images/work-stationery.jpg",
    alt: "Printed postcard and envelope corporate stationery set",
  },
  /* Hero diary pages (images generated in Google Flow) */
  bookPrinting: {
    src: "/images/book-printing.jpg",
    alt: "Offset printing press running a print job",
  },
  bookDiaries: {
    src: "/images/book-diaries.jpg",
    alt: "Personalized corporate diaries",
  },
  bookGifts: {
    src: "/images/book-gifts.jpg",
    alt: "Branded corporate gift box",
  },
  bookStationery: {
    src: "/images/book-stationery.jpg",
    alt: "Stationery and paper products",
  },
} as const;

export type ServiceIcon = "printer" | "diary" | "gift" | "stationery";

export const services: {
  id: string;
  title: string;
  description: string;
  icon: ServiceIcon;
  formValue: string;
}[] = [
  {
    id: "offset-digital",
    title: "Offset & Digital Printing",
    description: "Business cards, brochures, flyers and promotional materials.",
    icon: "printer",
    formValue: "Offset & Digital Printing",
  },
  {
    id: "diaries",
    title: "Customized Diaries",
    description: "Personalized diaries, notebooks and corporate planners.",
    icon: "diary",
    formValue: "Customized Diaries",
  },
  {
    id: "gifts",
    title: "Corporate Gifts",
    description: "Branded gift products and customized packaging.",
    icon: "gift",
    formValue: "Corporate Gifts",
  },
  {
    id: "stationery",
    title: "Stationery & Paper",
    description: "Wholesale and retail stationery products.",
    icon: "stationery",
    formValue: "Stationery & Paper",
  },
];

/** Options for the "Required Printing Service" field. */
export const serviceOptions = [
  "Offset & Digital Printing",
  "Business Cards",
  "Brochures & Flyers",
  "Customized Diaries",
  "Corporate Gifts",
  "Stationery & Paper",
  "Other",
] as const;

export type WorkItem = {
  id: string;
  title: string;
  category: string;
  photo: { src: string; alt: string };
  layout: "feature" | "standard" | "wide";
};

export const workItems: WorkItem[] = [
  { id: "cards", title: "Business Cards", category: "Identity", photo: photos.businessCards, layout: "feature" },
  { id: "diaries", title: "Customized Diaries", category: "Diaries & Planners", photo: photos.diaries, layout: "standard" },
  { id: "stationery", title: "Corporate Stationery", category: "Stationery", photo: photos.stationery, layout: "standard" },
  { id: "gifts", title: "Gift Packaging", category: "Corporate Gifts", photo: photos.gift, layout: "standard" },
  { id: "brochures", title: "Brochures", category: "Marketing Print", photo: photos.brochure, layout: "standard" },
  { id: "offset", title: "Offset Printing Projects", category: "Colour-matched Runs", photo: photos.swatches, layout: "wide" },
];

export const steps = [
  {
    number: "01",
    title: "Share Your Requirements",
    text: "Tell us the product, size, quantity and timeline — by call, WhatsApp or the enquiry form.",
  },
  {
    number: "02",
    title: "Approve the Design",
    text: "We prepare a proof for your review. Printing starts only after you approve every detail.",
  },
  {
    number: "03",
    title: "We Print Your Order",
    text: "Your job is printed offset or digitally, then finished and checked with care.",
  },
  {
    number: "04",
    title: "Ready for Delivery",
    text: "Neatly packed and ready on the agreed date for pickup or delivery.",
  },
] as const;
