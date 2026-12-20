// import axios from "axios";

/**
 * Subscribe an email to the newsletter.
 * For now it only waits a moment and succeeds (no backend yet).
 *
 * When the backend is ready, replace the body with:
 *   const { data } = await axios.post(`${import.meta.env.VITE_API_URL}/newsletter`, { email });
 *   return data;
 */
export const subscribeNewsletter = async ({ email }) => {
  void email;
  await new Promise((resolve) => setTimeout(resolve, 600));
  return { success: true };
};
