// import axios from "axios";
import { aboutData } from "../data/aboutData";

/**
 * Get the About page content.
 * For now it returns the local mock data.
 *
 * When the backend is ready, replace the body with:
 *   const { data } = await axios.get(`${import.meta.env.VITE_API_URL}/about`, {
 *     params: { lang },
 *   });
 *   return data;
 */
export const fetchAbout = async (lang) => {
  void lang; // will be sent to the backend to get the right language
  return aboutData;
};
