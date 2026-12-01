/** Shared enquiry-form validation, used by the browser form and the API route. */

export type EnquiryInput = {
  name: string;
  phone: string;
  email: string;
  service: string;
  quantity: string;
  details: string;
};

export type EnquiryField = keyof EnquiryInput;
export type EnquiryErrors = Partial<Record<EnquiryField, string>>;

export const emptyEnquiry: EnquiryInput = {
  name: "",
  phone: "",
  email: "",
  service: "",
  quantity: "",
  details: "",
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Accepts Indian mobile/landline numbers with or without +91, spaces or dashes. */
export function normalisePhone(raw: string): string {
  return raw.replace(/[\s()-]/g, "");
}

export function validateField(field: EnquiryField, value: string): string | undefined {
  const v = value.trim();
  switch (field) {
    case "name":
      if (!v) return "Please enter your full name.";
      if (v.length < 2) return "Name looks too short.";
      if (v.length > 80) return "Please keep the name under 80 characters.";
      return;
    case "phone": {
      if (!v) return "Please enter a phone number so we can reach you.";
      const digits = normalisePhone(v).replace(/^\+?91(?=\d{10}$)/, "").replace(/^0(?=\d{10}$)/, "");
      if (!/^\d{10}$/.test(digits)) return "Enter a valid 10-digit phone number.";
      return;
    }
    case "email":
      if (!v) return "Please enter your email address.";
      if (!EMAIL_RE.test(v) || v.length > 120) return "Enter a valid email address.";
      return;
    case "service":
      if (!v) return "Please choose the printing service you need.";
      return;
    case "quantity": {
      if (!v) return "Please enter the quantity you need.";
      const n = Number(v);
      if (!Number.isInteger(n) || n < 1) return "Quantity should be a whole number of 1 or more.";
      if (n > 10_000_000) return "For very large runs, please call us directly.";
      return;
    }
    case "details":
      if (!v) return "Please describe what you would like printed.";
      if (v.length < 10) return "Add a little more detail (at least 10 characters).";
      if (v.length > 2000) return "Please keep the description under 2000 characters.";
      return;
  }
}

export function validateEnquiry(input: EnquiryInput): EnquiryErrors {
  const errors: EnquiryErrors = {};
  (Object.keys(emptyEnquiry) as EnquiryField[]).forEach((field) => {
    const message = validateField(field, input[field] ?? "");
    if (message) errors[field] = message;
  });
  return errors;
}

export function enquiryToText(e: EnquiryInput): string {
  return [
    `Name: ${e.name.trim()}`,
    `Phone: ${e.phone.trim()}`,
    `Email: ${e.email.trim()}`,
    `Service: ${e.service}`,
    `Quantity: ${e.quantity}`,
    "",
    "Requirements:",
    e.details.trim(),
  ].join("\n");
}
