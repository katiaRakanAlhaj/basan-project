/**
 * Home page content.
 * ------------------------------------------------------------
 * This is MOCK data with the same shape the backend should return
 * from the home endpoint. When the API is ready, only
 * `features/api/fecthHome.js` changes; the components stay the same.
 *
 * Conventions:
 *  - `to`    → internal route WITHOUT the language prefix ("" = home).
 *              The /en or /ar prefix is added automatically.
 *  - `null`  → value not confirmed yet; the UI shows a "[To Confirm]" badge
 *              (e.g. a missing logo or image).
 */

export const homeData = {
  hero: {
    eyebrow: ["Market Entry", "Growth", "Investment"],
    title: "From Registration to Expansion, Your Local Partner in Saudi Arabia.",
    description:
      "Since 2013, Basan Group has helped international companies establish, develop and scale their business in Saudi Arabia. We handle registration, setup, licensing and business development, and we invest across seven sectors of the Saudi and regional economy.",
    image: null, // image URL from backend, e.g. "https://.../riyadh.jpg"
    imageAlt: "Riyadh skyline",
    imageCaption: ["Enter", "Register", "Establish", "Grow", "Expand"],
    buttons: [
      { id: 1, label: "Start Your Saudi Journey", to: "market-entry", variant: "primary" },
      { id: 2, label: "Explore Our Companies", to: "our-companies", variant: "outline" },
    ],
  },

  partnerBanner: {
    logo: null,
    logoLabel: "Firm Logo",
    text: "In partnership with Majed Alshamlany Law Firm: every legal step of your market entry, handled through our partner firm.",
  },

  features: {
    title: "One Partner. Three Ways We Create Value.",
    items: [
      {
        id: 1,
        number: "01",
        title: "Enable",
        description:
          "We register, establish and launch international companies in Saudi Arabia, from company formation and licensing to a fully operating local presence.",
        link: { label: "Market Entry Services", to: "market-entry" },
      },
      {
        id: 2,
        number: "02",
        title: "Grow",
        description:
          "We open doors to clients, partners and opportunities, and we drive business development so our partners grow and expand across the Kingdom.",
        link: { label: "How We Grow Your Business", to: "market-entry" },
      },
      {
        id: 3,
        number: "03",
        title: "Invest",
        description:
          "We hold equity stakes in seven companies across technology, energy, real estate, construction, HR technology, fintech and education, and we invest alongside the partners we believe in.",
        link: { label: "Our Companies", to: "our-companies" },
      },
    ],
  },

  expandMarket: {
    title: "Expand Your Market. Grow in the Kingdom.",
    paragraphs: [
      "Every company entering a new market needs a partner on the ground, someone who knows the regulations, the stakeholders and the way business gets done. In Saudi Arabia, that partner is Basan Group.",
      "We take international companies from first conversation to full operation: registering the company, coordinating licences, setting up the local presence, connecting them with customers and partners, and supporting their growth and expansion. Where there is strong alignment, we also invest.",
    ],
    steps: [
      { id: 1, number: "01", title: "Enter", description: "Market assessment and entry structure" },
      { id: 2, number: "02", title: "Register", description: "Company formation, registration and licensing" },
      { id: 3, number: "03", title: "Establish", description: "Local presence, operations and compliance" },
      { id: 4, number: "04", title: "Grow", description: "Business development, clients and partnerships" },
      { id: 5, number: "05", title: "Expand", description: "Scale across the Kingdom, with capital where it fits", highlighted: true },
    ],
    link: { label: "See the Full Pathway", to: "market-entry" },
  },

  legalPartner: {
    card: {
      logo: null,
      logoLabel: "Firm Logo",
      name: "Majed Alshamlany Law Firm",
      link: { label: "Meet Our Legal Partner", to: "legal-partner" },
    },
    title: "Legal Certainty, Built In",
    description:
      "Basan Group and its founder work in partnership with Majed Alshamlany Law Firm, which handles all legal work for Basan and for the companies we bring to the Kingdom. Company formation, contracts, licensing, labour and residency matters, and intellectual property are all managed by one trusted legal partner, coordinated through one point of contact.",
    button: { label: "Meet Our Legal Partner", to: "legal-partner" },
  },

  companies: {
    title: "The Basan Group of Companies",
    subtitle: "Basan Group holds equity stakes in seven companies across seven sectors.",
    items: [
      { id: 1, name: "Madark", sector: "Fintech", to: "our-companies" },
      { id: 2, name: "HAL Energy", sector: "Energy Services", to: "our-companies" },
      { id: 3, name: "adesso Arabia", sector: "Technology & Digital Transformation", to: "our-companies" },
      { id: 4, name: "Elite Homes", sector: "Residential Real Estate", to: "our-companies" },
      { id: 5, name: "MAC Electromechanical", sector: "Construction & MEP", to: "our-companies" },
      { id: 6, name: "Perle", sector: "HR Technology & AI", to: "our-companies" },
      { id: 7, name: "Tafawaq", sector: "Education Technology", to: "our-companies" },
    ],
    viewAll: { title: "View All Companies", label: "Our Companies", to: "our-companies" },
    sectorsTitle: "Sectors We Invest In",
    sectors: [
      { id: 1, name: "Fintech" },
      { id: 2, name: "Energy" },
      { id: 3, name: "Technology & Digital Transformation" },
      { id: 4, name: "Real Estate" },
      { id: 5, name: "Construction & MEP" },
      { id: 6, name: "HR Technology & AI" },
      { id: 7, name: "Education Technology" },
    ],
  },

  whySaudi: {
    title: "Why Saudi Arabia, Why Now",
    paragraphs: [
      "Saudi Arabia is one of the world's most dynamic economies in transformation. Under Vision 2030, the Kingdom is investing at scale in technology, energy, housing, financial services, education and human capital, and it welcomes international companies that bring expertise and commit to the market.",
      "For those companies, the opportunity is real, and the right entry makes all the difference: the right structure, the right partners and a clear plan. That is what Basan Group provides.",
    ],
  },

  cta: {
    title: "Bringing Your Business to Saudi Arabia?",
    description: "Tell us what you do and where you want to grow. We will map out your path into the Kingdom.",
    button: { label: "Talk to Our Team", to: "contact" },
  },
};
