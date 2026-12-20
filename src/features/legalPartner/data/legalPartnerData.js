/**
 * Legal Partner page content.
 * ------------------------------------------------------------
 * MOCK data with the same shape the backend should return.
 * When the API is ready, only `legalPartner/api/fetchLegalPartner.js` changes.
 *
 * Buttons are NOT here: they are fixed in the components (locale/*.json).
 *
 * Conventions (same as the other pages):
 *  - `null` → not confirmed yet → shows "[To Confirm]".
 */

export const legalPartnerData = {
  header: {
    logo: null, // law firm logo URL
    logoLabel: "Firm Logo",
    title: "Our Legal Partner",
    subtitle: "In partnership with Majed Alshamlany Law Firm.",
  },

  about: {
    paragraphs: [
      "Basan Group and its founder work in partnership with Majed Alshamlany Law Firm, a Riyadh-based law firm. The firm handles all legal work for Basan Group and for the companies we bring to Saudi Arabia.",
      "For our partners, this means legal and commercial work move together: one coordinated team, one point of contact, and no hand-offs between separate advisers.",
    ],
  },

  coverage: {
    title: "What the Partnership Covers",
    points: [
      { id: 1, text: "Company formation, restructuring and corporate documentation" },
      { id: 2, text: "Commercial contracts and agreements" },
      { id: 3, text: "Labour and residency regulations" },
      { id: 4, text: "Intellectual property, trademarks and licensing" },
      { id: 5, text: "Commercial and industrial investment projects" },
      { id: 6, text: "Tax and customs matters" },
      { id: 7, text: "Representation before the courts" },
    ],
    firm: {
      name: "Majed Alshamlany Law Firm",
      website: "https://alshamlanylaw.com", // null → "[To Confirm]"
    },
  },
};
