// import axios from "axios";
import { leadershipData } from "../data/leadershipData";

/**
 * Get the Leadership page content.
 * For now it returns the local mock data.
 *
 * When the backend is ready, replace the body with:
 *   const { data } = await axios.get(`${import.meta.env.VITE_API_URL}/leadership`, {
 *     params: { lang },
 *   });
 *   return data;
 */
export const fetchLeadership = async (lang) => {
  void lang; // will be sent to the backend to get the right language
  return leadershipData;
};
