// import axios from "axios";
import { insightsData } from "../data/insightsData";

/**
 * Get the Insights page content.
 * For now it returns the local mock data.
 *
 * When the backend is ready, replace the body with:
 *   const { data } = await axios.get(`${import.meta.env.VITE_API_URL}/insights`, {
 *     params: { lang },
 *   });
 *   return data;
 */
export const fetchInsights = async (lang) => {
  void lang; // will be sent to the backend to get the right language
  return insightsData;
};
