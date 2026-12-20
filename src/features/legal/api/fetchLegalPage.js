// import axios from "axios";
import { legalData } from "../data/legalData";

/**
 * Get one legal page by its slug ("privacy-policy" | "terms-of-use").
 * For now it returns the local mock data.
 *
 * When the backend is ready, replace the body with:
 *   const { data } = await axios.get(`${import.meta.env.VITE_API_URL}/legal/${slug}`, {
 *     params: { lang },
 *   });
 *   return data;
 */
export const fetchLegalPage = async (slug, lang) => {
  void lang; // will be sent to the backend to get the right language
  const page = legalData[slug];
  if (!page) throw new Error(`Unknown legal page: ${slug}`);
  return page;
};
