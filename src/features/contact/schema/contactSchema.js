import { z } from "zod";

/**
 * Rules for the contact form. `t` = translate function, so error messages
 * follow the current language. Fields marked * in the design are required.
 */
export const makeContactSchema = (t) =>
  z.object({
    fullName: z.string().trim().min(2, t("contact.errors.fullName")),
    company: z.string().trim().min(1, t("contact.errors.company")),
    jobTitle: z.string().trim().optional(),
    email: z.string().trim().email(t("contact.errors.email")),
    phone: z
      .string()
      .trim()
      .refine((v) => v === "" || /^\+?[0-9\s()-]{7,20}$/.test(v), t("contact.errors.phone")),
    country: z.string().min(1, t("contact.errors.country")),
    enquiryType: z.string().min(1, t("contact.errors.enquiryType")),
    message: z.string().trim().min(10, t("contact.errors.message")),
    consent: z.boolean().refine((v) => v === true, t("contact.errors.consent")),
  });

export const contactDefaultValues = {
  fullName: "",
  company: "",
  jobTitle: "",
  email: "",
  phone: "",
  country: "",
  enquiryType: "",
  message: "",
  consent: false,
};
