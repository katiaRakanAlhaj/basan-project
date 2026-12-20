// import axios from "axios";

/**
 * Send the contact form.
 * For now it only waits a moment and succeeds (no backend yet).
 *
 * `values` = { fullName, company, jobTitle, email, phone, country, enquiryType, message, consent }
 *
 * When the backend is ready, replace the body with:
 *   const { data } = await axios.post(`${import.meta.env.VITE_API_URL}/contact`, values);
 *   return data;
 */
export const sendContactMessage = async (values) => {
  void values;
  await new Promise((resolve) => setTimeout(resolve, 800));
  return { success: true };
};
