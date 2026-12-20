// import axios from "axios";
import { contactData } from "../data/contactData";

/**
 * Get the Contact page content.
 * For now it returns the local mock data.
 *
 * When the backend is ready, replace the body with:
 *   const { data } = await axios.get(`${import.meta.env.VITE_API_URL}/contact`, {
 *     params: { lang },
 *   });
 *   return data;
 */
export const fetchContact = async (lang) => {
  void lang; // will be sent to the backend to get the right language
  return contactData;
};
