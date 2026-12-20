// import axios from "axios";
import { marketEntryData } from "../data/marketEntryData";

/**
 * Get the Market Entry page content.
 * For now it returns the local mock data.
 *
 * When the backend is ready, replace the body with:
 *   const { data } = await axios.get(`${import.meta.env.VITE_API_URL}/market-entry`, {
 *     params: { lang },
 *   });
 *   return data;
 */
export const fetchMarketEntry = async (lang) => {
  void lang; // will be sent to the backend to get the right language
  return marketEntryData;
};
