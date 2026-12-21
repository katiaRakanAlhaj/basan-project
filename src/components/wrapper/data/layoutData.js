/**
 * Shared layout content (navbar, footer).
 * Footer content: same shape the backend should return later.
 * `to` = route without language prefix; `href: null` = link not confirmed yet.
 */

export const brand = { primary: "Basan", secondary: "Group" };

/**
 * Navbar links: fixed in the frontend (NOT from the backend).
 * `labelKey` is a key in locale/en.json and locale/ar.json.
 */
export const navData = {
  links: [
    { id: 1, labelKey: "nav.home", to: "" },
    { id: 2, labelKey: "nav.marketEntry", to: "market-entry" },
    { id: 3, labelKey: "nav.legalPartner", to: "legal-partner" },
    { id: 4, labelKey: "nav.ourCompanies", to: "our-companies" },
    { id: 5, labelKey: "nav.sectors", to: "sectors" },
    { id: 6, labelKey: "nav.about", to: "about" },
    { id: 7, labelKey: "nav.insights", to: "insights" },
    { id: 8, labelKey: "nav.contact", to: "contact" },
  ],
  cta: { labelKey: "buttons.enterSaudiMarket", to: "market-entry" },
};

export const footerData = {
  tagline: "From Registration to Expansion, Your Local Partner in Saudi Arabia.",
  paragraphs: [
    "A Saudi holding company investing across seven sectors. Since 2013.",
    "In partnership with Majed Alshamlany Law Firm.",
  ],
  columns: [
    {
      id: 1,
      title: "Services",
      links: [
        { id: 1, label: "Market Entry", to: "market-entry" },
        { id: 2, label: "Company Registration & Setup", to: "market-entry" },
        { id: 3, label: "Business Development", to: "market-entry" },
        { id: 4, label: "Growth & Expansion", to: "market-entry" },
        { id: 5, label: "Legal Partner", to: "legal-partner" },
      ],
    },
    {
      id: 2,
      title: "Our Companies",
      links: [
        { id: 1, label: "Madark", to: "our-companies" },
        { id: 2, label: "HAL Energy", to: "our-companies" },
        { id: 3, label: "adesso Arabia", to: "our-companies" },
        { id: 4, label: "Elite Homes", to: "our-companies" },
        { id: 5, label: "MAC Electromechanical", to: "our-companies" },
        { id: 6, label: "Perle", to: "our-companies" },
        { id: 7, label: "Tafawaq", to: "our-companies" },
      ],
    },
    {
      id: 3,
      title: "Connect",
      links: [
        { id: 1, label: "About", to: "about" },
        { id: 2, label: "Leadership", to: "leadership" },
        { id: 3, label: "Insights", to: "insights" },
        { id: 4, label: "Contact Us", to: "contact" },
        { id: 5, label: "LinkedIn", href: null, external: true },
        { id: 6, label: "X", href: null, external: true },
      ],
    },
  ],
  copyright: "© 2026 Basan Group. All rights reserved.",
  legal: [
    { id: 1, label: "Privacy Policy", to: "privacy-policy" },
    { id: 2, label: "Terms of Use", to: "terms-of-use" },
    { id: 3, label: "Commercial registration", value: null },
  ],
  languages: [
    { code: "en", label: "English" },
    { code: "ar", label: "العربية" },
  ],
};
