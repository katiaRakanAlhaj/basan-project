/**
 * Contact page content.
 * ------------------------------------------------------------
 * MOCK data with the same shape the backend should return.
 * When the API is ready, only `contact/api/fetchContact.js` changes.
 *
 * Form labels, error messages and the button are NOT here:
 * they are fixed in the components (locale/*.json).
 *
 * Conventions:
 *  - `null` → not confirmed yet → shows "[To Confirm]".
 */

export const contactData = {
  header: {
    title: "Contact Us",
    subtitle: "Tell us where you want to grow.",
  },

  intro: {
    text: "Whether you are an international company planning to enter Saudi Arabia, a business seeking investment, or a member of the media, we would be glad to hear from you.",
  },

  // Options of the "Enquiry Type" dropdown. `id` is what is sent to the backend.
  // NOTE: not shown in the design — placeholder list, to be confirmed.
  enquiryTypes: [
    { id: "market-entry", name: "Market Entry" },
    { id: "business-development", name: "Business Development" },
    { id: "investment", name: "Investment Partnership" },
    { id: "legal", name: "Legal Services" },
    { id: "media", name: "Media Enquiry" },
    { id: "other", name: "Other" },
  ],

  // Dark card on the side
  info: {
    title: "Basan Group",
    streetAddress: null,
    city: "Riyadh, Kingdom of Saudi Arabia",
    email: null, // e.g. "info@basangroup.com"
    phone: null, // e.g. "+966 11 000 0000"
    workingDays: "Sunday–Thursday",
    workingHours: null, // e.g. "9:00–17:00"
  },
};
