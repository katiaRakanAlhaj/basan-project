/**
 * Sectors page content.
 * ------------------------------------------------------------
 * MOCK data with the same shape the backend should return.
 * When the API is ready, only `sectors/api/fetchSectors.js` changes.
 *
 * The "Company:" label is NOT here: it is fixed in the component (locale/*.json).
 */

export const sectorsData = {
  header: {
    title: "Sectors We Invest In",
    subtitle: "Seven sectors at the heart of Saudi Arabia's transformation and the region's growth.",
  },

  sectors: [
    {
      id: 1,
      name: "Fintech",
      description:
        "Financial innovation is expanding access and choice. We back licensed fintech that makes everyday commitments, such as education fees, simpler for families.",
      company: "Madark",
    },
    {
      id: 2,
      name: "Energy",
      description:
        "Energy remains central to the Saudi economy. We support specialised providers that bring proven offshore, onshore and engineering capability to the sector.",
      company: "HAL Energy",
    },
    {
      id: 3,
      name: "Technology & Digital Transformation",
      description:
        "Digital transformation is reshaping government and enterprise. We back technology that helps organisations modernise securely and at scale.",
      company: "adesso Arabia",
    },
    {
      id: 4,
      name: "Real Estate",
      description:
        "Quality housing is a national priority. We invest in residential development that raises the standard of family living.",
      company: "Elite Homes",
    },
    {
      id: 5,
      name: "Construction & MEP",
      description:
        "Every great development depends on the systems inside it. We hold a stake in integrated MEP contracting that delivers to demanding standards.",
      company: "MAC Electromechanical",
    },
    {
      id: 6,
      name: "HR Technology & AI",
      description:
        "Talent is the engine of growth. We support AI-driven solutions that help employers hire faster and smarter.",
      company: "Perle",
    },
    {
      id: 7,
      name: "Education Technology",
      description:
        "Human capability is at the core of Vision 2030. We invest in platforms that help students prepare and achieve their goals.",
      company: "Tafawaq",
    },
  ],
};
