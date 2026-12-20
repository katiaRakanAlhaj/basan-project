// import axios from "axios";
import { legalPartnerData } from "../data/legalPartnerData";

/**
 * Get the Legal Partner page content.
 * For now it returns the local mock data.
 *
 * When the backend is ready, replace the body with:
 *   const { data } = await axios.get(`${import.meta.env.VITE_API_URL}/legal-partner`, {
 *     params: { lang },
 *   });
 *   return data;
 */
export const fetchLegalPartner = async (lang) => {
  void lang; // will be sent to the backend to get the right language
  return legalPartnerData;
};
