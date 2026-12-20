/**
 * Insights & News page content.
 * ------------------------------------------------------------
 * MOCK data with the same shape the backend should return.
 * When the API is ready, only `insights/api/fetchInsights.js` changes.
 *
 * Buttons / form labels are NOT here: they are fixed in the components (locale/*.json).
 *
 * Conventions:
 *  - `categoryId` → links an article to one of `categories` (used by the filter).
 *  - `articles: []` → no articles yet → `emptyMessage` is shown ("Coming soon").
 */

export const insightsData = {
  header: {
    title: "Insights & News",
    subtitle:
      "News from Basan Group and our companies, and practical perspectives on entering and growing in Saudi Arabia.",
  },

  // Filter buttons ("All" is added automatically by the frontend)
  categories: [
    { id: 1, name: "Group News" },
    { id: 2, name: "Company News" },
    { id: 3, name: "Market Entry Insights" },
  ],

  // Empty for now. Example of one article the backend can send:
  // {
  //   id: 1,
  //   categoryId: 1,
  //   title: "Basan Group welcomes a new partner",
  //   excerpt: "A short summary of the article...",
  //   date: "2026-12-01",
  //   image: "https://.../photo.jpg", // or null
  // }
  articles: [],

  emptyMessage:
    "Coming soon. We will be sharing news from across the group and practical perspectives on entering and growing in the Kingdom.",

  newsletter: {
    text: "Stay informed. Receive Basan Group news and insights.",
  },
};
