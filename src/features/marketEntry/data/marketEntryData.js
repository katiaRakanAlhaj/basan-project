/**
 * Market Entry page content.
 * ------------------------------------------------------------
 * MOCK data with the same shape the backend should return.
 * When the API is ready, only `marketEntry/api/fetchMarketEntry.js` changes.
 *
 * Buttons are NOT here: they are fixed in the components (locale/*.json).
 *
 * Conventions (same as homeData.js):
 *  - `to`              → route without language prefix.
 *  - `null`            → not confirmed yet → shows "[To Confirm]".
 *  - `toConfirm: true` → text is shown, with a "[To Confirm]" badge next to it.
 */

export const marketEntryData = {
  header: {
    title: "Market Entry Services",
    subtitle:
      "Everything an international company needs to enter, establish and expand in Saudi Arabia, through one local partner.",
  },

  intro: {
    text: "Entering any new market takes more than a strong product. It takes local knowledge, the right legal structure and trusted relationships. Basan Group brings all three together. We act as your local partner from the first assessment to day-to-day operations, and we stay with you as you grow.",
  },

  services: {
    items: [
      {
        id: 1,
        number: "1",
        title: "Company Registration & Setup",
        description:
          "We take care of establishing your Saudi entity, from choosing the right structure to completing registration.",
        points: [
          { id: 1, text: "Entry structure advisory (branch, subsidiary or joint venture)" },
          { id: 2, text: "Company formation and commercial registration" },
          { id: 3, text: "Articles of association and corporate documentation" },
          { id: 4, text: "Bank account and post-registration setup coordination" },
        ],
      },
      {
        id: 2,
        number: "2",
        title: "Licensing & Regulatory Coordination",
        description:
          "We coordinate the licences and approvals your business needs, so you can operate with confidence from day one.",
        points: [
          { id: 1, text: "Investment and sector licence coordination" },
          { id: 2, text: "Regulatory readiness and compliance planning" },
          { id: 3, text: "Governance, risk and compliance (GRC) frameworks" },
          { id: 4, text: "Ongoing regulatory follow-up" },
        ],
      },
      {
        id: 3,
        number: "3",
        title: "Local Presence & Operations",
        description: "We help you build a working presence in the Kingdom, not just a registered one.",
        points: [
          { id: 1, text: "Office and operating-model setup" },
          { id: 2, text: "Saudization and local hiring planning" },
          { id: 3, text: "Vendor and supplier registration support", toConfirm: true },
          { id: 4, text: "Operational support through launch" },
        ],
      },
      {
        id: 4,
        number: "4",
        title: "Business Development",
        description: "We connect you with the clients, partners and opportunities that move your business forward.",
        points: [
          { id: 1, text: "Market and opportunity mapping" },
          { id: 2, text: "Client introductions and partner matching" },
          { id: 3, text: "Tender and pipeline development" },
          { id: 4, text: "Positioning and communications for the Saudi market" },
        ],
      },
      {
        id: 5,
        number: "5",
        title: "Growth & Expansion",
        description: "Once you are established, we help you scale across the Kingdom and beyond.",
        points: [
          { id: 1, text: "Growth strategy and expansion planning" },
          { id: 2, text: "New regions, sectors and channels" },
          { id: 3, text: "Strategic partnerships and joint ventures" },
          { id: 4, text: "Performance reviews with management teams" },
        ],
      },
      {
        id: 6,
        number: "6",
        title: "Investment & Capital",
        description: "Where there is strong alignment, Basan Group invests alongside its partners.",
        points: [
          { id: 1, text: "Equity investment in Saudi entities" },
          { id: 2, text: "Joint ventures with international companies" },
          { id: 3, text: "Long-term, hands-on ownership" },
        ],
      },
    ],
  },

  legalWork: {
    card: {
      logo: null,
      logoLabel: "Firm Logo",
      title: "Legal Work, Handled by Our Partner Firm",
    },
    description:
      "All legal work for our clients is delivered in partnership with Majed Alshamlany Law Firm, so your legal and commercial setup move together.",
    points: [
      { id: 1, text: "Company formation and corporate documentation" },
      { id: 2, text: "Contract drafting and review" },
      { id: 3, text: "Labour and residency regulations" },
      { id: 4, text: "Intellectual property, trademarks and licensing" },
      { id: 5, text: "Tax and customs matters" },
      { id: 6, text: "Representation before the courts" },
    ],
  },

  pathway: {
    title: "Your Pathway With Basan",
    steps: [
      { id: 1, number: "01", title: "Enter", description: "We understand your business and ambitions, assess the opportunity and agree the right entry structure." },
      { id: 2, number: "02", title: "Register", description: "We form and register your company and coordinate licences, with legal work handled by our partner firm." },
      { id: 3, number: "03", title: "Establish", description: "We set up your local presence and operations, and put governance and compliance in place." },
      { id: 4, number: "04", title: "Grow", description: "We introduce you to clients and partners, build your pipeline and position your brand." },
      { id: 5, number: "05", title: "Expand", description: "We support your expansion across the Kingdom and, where it fits, invest alongside you." },
    ],
    closing: "From Registration to Expansion, Your Local Partner in Saudi Arabia.",
  },

  partnershipModels: {
    title: "Flexible Partnership Models",
    confirmed: false, // false → shows "[To Confirm]" next to the title
    items: [
      { id: 1, number: "1", title: "Market Entry Partner", description: "A structured engagement that takes you from assessment to operational launch." },
      { id: 2, number: "2", title: "Local Growth Partner", description: "An ongoing partnership focused on business development, clients and expansion." },
      { id: 3, number: "3", title: "Investment Partner", description: "Where there is strong alignment, we take an equity stake or form a joint venture." },
    ],
  },

  trustedBy: {
    title: "Trusted by International Companies",
    description:
      "Our companies include the Saudi presence of established international firms, including adesso from Germany in technology and HAL from India in energy. Both chose Basan Group as their partner in the Kingdom.",
  },

  cta: {
    title: "Tell Us What You Want to Bring to Saudi Arabia",
    description:
      "Share a few details about your company, and our team will come back to you to arrange an introductory conversation.",
  },
};
