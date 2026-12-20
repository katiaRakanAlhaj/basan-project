/**
 * Legal pages content (Privacy Policy, Terms of Use).
 * ------------------------------------------------------------
 * MOCK data with the same shape the backend should return.
 * When the API is ready, only `legal/api/fetchLegalPage.js` changes.
 *
 * Conventions:
 *  - `sections: null` → text not written yet → shows "[To Confirm]".
 *  - When ready, send sections like:
 *      sections: [
 *        { id: 1, heading: "1. Introduction", paragraphs: ["...", "..."] },
 *        { id: 2, heading: "2. Information we collect", paragraphs: ["..."] },
 *      ]
 *  - `updatedAt` (optional) → "Last updated" line under the title, e.g. "2026-12-01".
 */

export const legalData = {
  "privacy-policy": {
    title: "Privacy Policy",
    updatedAt: null,
    sections: null,
  },
  "terms-of-use": {
    title: "Terms of Use",
    updatedAt: null,
    sections: null,
  },
};
