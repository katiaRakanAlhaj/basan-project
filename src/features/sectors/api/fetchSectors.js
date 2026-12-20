// import axios from "axios";
import { sectorsData } from "../data/sectorsData";

/**
 * Get the Sectors page content.
 * For now it returns the local mock data.
 *
 * When the backend is ready, replace the body with:
 *   const { data } = await axios.get(`${import.meta.env.VITE_API_URL}/sectors`, {
 *     params: { lang },
 *   });
 *   return data;
 */
export const fetchSectors = async (lang) => {
  void lang; // will be sent to the backend to get the right language
  return sectorsData;
};
