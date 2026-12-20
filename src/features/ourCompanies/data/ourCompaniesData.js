/**
 * Our Companies page content.
 * ------------------------------------------------------------
 * MOCK data with the same shape the backend should return.
 * When the API is ready, only `ourCompanies/api/fetchOurCompanies.js` changes.
 *
 * Buttons are NOT here: they are fixed in the components (locale/*.json).
 *
 * Conventions:
 *  - `sectorId`         → links a company to one of `sectors` (used by the filter).
 *  - `logo: null`       → shows the company initials instead of a logo.
 *  - `website: null`    → shows "[To Confirm]" instead of the link.
 *  - `websiteToConfirm` → link is shown, with a "[To Confirm]" badge next to it.
 *  - `nameAr`           → optional Arabic name shown next to the English name.
 */

export const ourCompaniesData = {
  header: {
    title: "Our Companies",
    subtitle: "Basan Group holds equity stakes in seven companies across seven sectors.",
  },

  intro: {
    text: "Our equity holdings span the sectors shaping the future of the Kingdom and the region. We are active owners: we bring governance, local market access and business development to every company in which we hold a stake.",
  },

  // Filter buttons ("All" is added automatically by the frontend)
  sectors: [
    { id: 1, name: "Fintech" },
    { id: 2, name: "Energy" },
    { id: 3, name: "Technology" },
    { id: 4, name: "Real Estate" },
    { id: 5, name: "Construction & MEP" },
    { id: 6, name: "HR Tech & AI" },
    { id: 7, name: "EdTech" },
  ],

  companies: [
    {
      id: 1,
      name: "Madark",
      nameAr: "مدارك",
      sectorId: 1,
      sectorLabel: "Fintech (Education Financing)",
      tagline: "Study now, pay later.",
      description:
        "Madark is a Saudi education fintech that makes school and university fees easier to manage by splitting them into up to 12 monthly instalments, with no interest and no late fees. Supervised by the Saudi Central Bank (SAMA) and Sharia-compliant, Madark gives families flexibility, and gives educational institutions upfront payment and simpler fee collection.",
      logo: null,
      website: "https://madark.sa",
    },
    {
      id: 2,
      name: "HAL Energy",
      nameAr: null,
      sectorId: 2,
      sectorLabel: "Energy Services",
      tagline: "Offshore and onshore energy services for the Kingdom's energy sector.",
      description:
        "HAL Energy brings the capabilities of HAL Offshore, an established Indian provider of offshore and land-based EPC projects and underwater services, to Saudi Arabia. Its capabilities span engineering, procurement and construction (EPC), marine and vessel services, and engineering support for oil and gas operations.",
      logo: null,
      website: null,
    },
    {
      id: 3,
      name: "adesso Arabia",
      nameAr: null,
      sectorId: 3,
      sectorLabel: "Technology & Digital Transformation",
      tagline: "German IT expertise, delivered in Riyadh.",
      description:
        "adesso Arabia is the Saudi presence of adesso, a leading German IT services and consulting group. From Riyadh, it helps organisations turn transformation goals into secure, scalable digital solutions across IT consultancy, cloud, data and analytics, generative AI, cybersecurity and software development, with a focus on sectors such as banking and insurance.",
      logo: null,
      website: "https://adesso.sa",
    },
    {
      id: 4,
      name: "Elite Homes",
      nameAr: "منازل النخبة",
      sectorId: 4,
      sectorLabel: "Residential Real Estate",
      tagline: "Distinguished villa living in the Eastern Province.",
      description:
        "Elite Homes develops premium residential villas in the Eastern Province, designed for families who value quality, space and a refined lifestyle.",
      logo: null,
      website: null,
    },
    {
      id: 5,
      name: "MAC Electromechanical",
      nameAr: null,
      sectorId: 5,
      sectorLabel: "Construction & MEP Contracting",
      tagline: "Integrated MEP and electromechanical contracting.",
      description:
        "MAC Electromechanical Engineering Contracting LLC is a Dubai-based MEP contractor delivering integrated mechanical, electrical and plumbing works for residential, commercial and hospitality developments. Its services cover HVAC, electrical power and lighting, plumbing and drainage, fire fighting and fire detection, testing and commissioning, and operation and maintenance.",
      logo: null,
      website: "https://mac-mep.ae",
      websiteToConfirm: true,
    },
    {
      id: 6,
      name: "Perle",
      nameAr: null,
      sectorId: 6,
      sectorLabel: "HR Technology & AI",
      tagline: "AI-powered recruitment, from job posting to hire.",
      description:
        "Perle is an AI recruitment platform that automates resume screening, video-interview analysis and the full hiring pipeline. Employers post a role, and Perle's AI evaluates every applicant, scores them on consistent criteria and produces a reasoned shortlist, so hiring teams focus on the right candidates. It supports both Arabic and English.",
      logo: null,
      website: "https://perle.ai",
    },
    {
      id: 7,
      name: "Tafawaq",
      nameAr: "تفوق",
      sectorId: 7,
      sectorLabel: "Education Technology",
      tagline: "Smart preparation for Saudi Arabia's national exams.",
      description:
        "Tafawaq is a Saudi edtech platform that prepares students for national standardised exams, including the General Aptitude Test (Qudurat), the Achievement Test (Tahsili) and STEP. It offers large question banks, full-length simulated exams, personalised study plans and performance reports on web, iOS and Android.",
      logo: null,
      website: "https://tafawaq.sa",
    },
  ],

  cta: {
    title: "Looking for an Investment Partner?",
    description:
      "We are always interested in businesses with strong fundamentals and a clear role to play in the growth of Saudi Arabia and the region.",
  },
};
