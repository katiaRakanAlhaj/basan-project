// import axios from "axios";
import { ourCompaniesData } from "../data/ourCompaniesData";

/**
 * Get the Our Companies page content.
 * For now it returns the local mock data.
 *
 * When the backend is ready, replace the body with:
 *   const { data } = await axios.get(`${import.meta.env.VITE_API_URL}/our-companies`, {
 *     params: { lang },
 *   });
 *   return data;
 */
export const fetchOurCompanies = async (lang) => {
  void lang; // will be sent to the backend to get the right language
  return ourCompaniesData;
};
