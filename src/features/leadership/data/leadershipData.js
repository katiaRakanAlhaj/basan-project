/**
 * Leadership page content.
 * ------------------------------------------------------------
 * MOCK data with the same shape the backend should return.
 * When the API is ready, only `leadership/api/fetchLeadership.js` changes.
 * `photo: null` = photo not provided yet (a placeholder is shown).
 */

export const leadershipData = {
  header: {
    title: "Leadership",
  },

  people: [
    {
      id: 1,
      name: "Musalli Almuammar",
      role: "Founder & Chairman",
      photo: null,
      bio: [
        "Musalli Almuammar founded Basan Group in 2013 and serves as its Chairman. His career spans legal advisory, governance, risk and compliance, corporate communications and senior leadership in Saudi sport and innovation.",
        "He served as President of Al Nassr Club (2021–2024), where he led the club through its privatisation and transfer to the Public Investment Fund. Earlier, he was President and Chairman of the Saudi Pro League (2018–2020), and Head of Marketing & Communications at Dhahran Techno Valley (King Fahd University of Petroleum & Minerals).",
        "Today, he applies that experience to helping Saudi and international companies build, govern and grow their businesses in the Kingdom.",
      ],
    },
  ],
};
