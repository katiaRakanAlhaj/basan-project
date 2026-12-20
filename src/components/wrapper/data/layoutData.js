/**
 * Shared layout content (navbar, footer, cookie banner).
 * Same shape the backend should return later.
 * `to` = route without language prefix; `href: null` = link not confirmed yet.
 */

export const brand = { primary: "Basan", secondary: "Group" };

export const navData = {
  links: [
    { id: 1, label: "Home", to: "" },
    { id: 2, label: "Market Entry", to: "market-entry" },
    { id: 3, label: "Legal Partner", to: "legal-partner" },
    { id: 4, label: "Our Companies", to: "our-companies" },
    { id: 5, label: "Sectors", to: "sectors" },
    { id: 6, label: "About", to: "about" },
    { id: 7, label: "Insights", to: "insights" },
    { id: 8, label: "Contact", to: "contact" },
  ],
  cta: { label: "Enter the Saudi Market", to: "market-entry" },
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
        { id: 2, label: "Leadership", to: "about" },
        { id: 3, label: "Insights", to: "insights" },
        { id: 4, label: "Contact Us", to: "contact" },
        { id: 5, label: "LinkedIn", href: null, external: true },
        { id: 6, label: "X", href: null, external: true },
      ],
    },
  ],
  copyright: "© 2026 Basan Group. All rights reserved.",
  legal: [
    { id: 1, label: "Privacy Policy", to: "about" },
    { id: 2, label: "Terms of Use", to: "about" },
    { id: 3, label: "Commercial registration", value: null },
  ],
  languages: [
    { code: "en", label: "English" },
    { code: "ar", label: "العربية" },
  ],
};

export const cookieData = {
  text: "We use cookies to improve your experience on our website. By continuing, you agree to our use of cookies.",
  learnMore: { label: "Learn More", to: "about" },
  accept: "Accept",
};
