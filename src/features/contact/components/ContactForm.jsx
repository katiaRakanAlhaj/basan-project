import { useMemo } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import { useTranslation } from "react-i18next";
import { useParams } from "react-router-dom";
import FormField from "../../../components/ui/FormField";
import LangLink from "../../../components/ui/LangLink";
import { inputClass } from "../../../components/ui/formStyles";
import { makeContactSchema, contactDefaultValues } from "../schema/contactSchema";
import { getCountryOptions } from "../data/countries";
import useSendContactMessage from "../hook/useSendContactMessage";

/** Contact form: labels/errors fixed + translated, enquiry types from data. */
const ContactForm = ({ enquiryTypes = [] }) => {
  const { t } = useTranslation();
  const { lang } = useParams();
  const { mutate, isPending } = useSendContactMessage();

  const schema = useMemo(() => makeContactSchema(t), [t]);
  const countries = useMemo(() => getCountryOptions(lang), [lang]);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({ resolver: zodResolver(schema), defaultValues: contactDefaultValues });

  const onSubmit = (values) =>
    mutate(values, {
      onSuccess: () => {
        toast.success(t("contact.success"));
        reset();
      },
      onError: () => toast.error(t("contact.error")),
    });

  // Props shared by every input: id, error state, accessible error link
  const fieldProps = (name) => ({
    id: name,
    "aria-invalid": !!errors[name],
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
    ...register(name),
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-8">
      <div className="grid gap-x-5 gap-y-6 sm:grid-cols-2">
        <FormField label={t("contact.fields.fullName")} htmlFor="fullName" required error={errors.fullName?.message}>
          <input type="text" autoComplete="name" className={inputClass(errors.fullName)} {...fieldProps("fullName")} />
        </FormField>

        <FormField label={t("contact.fields.company")} htmlFor="company" required error={errors.company?.message}>
          <input type="text" autoComplete="organization" className={inputClass(errors.company)} {...fieldProps("company")} />
        </FormField>

        <FormField label={t("contact.fields.jobTitle")} htmlFor="jobTitle" error={errors.jobTitle?.message}>
          <input type="text" autoComplete="organization-title" className={inputClass(errors.jobTitle)} {...fieldProps("jobTitle")} />
        </FormField>

        <FormField label={t("contact.fields.email")} htmlFor="email" required error={errors.email?.message}>
          <input type="email" autoComplete="email" dir="ltr" className={inputClass(errors.email)} {...fieldProps("email")} />
        </FormField>

        <FormField label={t("contact.fields.phone")} htmlFor="phone" error={errors.phone?.message}>
          <input type="tel" autoComplete="tel" dir="ltr" className={inputClass(errors.phone)} {...fieldProps("phone")} />
        </FormField>

        <FormField label={t("contact.fields.country")} htmlFor="country" required error={errors.country?.message}>
          <select className={inputClass(errors.country)} {...fieldProps("country")}>
            <option value="" />
            {countries.map((c) => (
              <option key={c.code} value={c.code}>
                {c.name}
              </option>
            ))}
          </select>
        </FormField>

        <FormField
          label={t("contact.fields.enquiryType")}
          htmlFor="enquiryType"
          required
          error={errors.enquiryType?.message}
          className="sm:col-span-2"
        >
          <select className={inputClass(errors.enquiryType)} {...fieldProps("enquiryType")}>
            <option value="" />
            {enquiryTypes.map((type) => (
              <option key={type.id} value={type.id}>
                {type.name}
              </option>
            ))}
          </select>
        </FormField>

        <FormField
          label={t("contact.fields.message")}
          htmlFor="message"
          required
          error={errors.message?.message}
          className="sm:col-span-2"
        >
          <textarea rows={5} className={`${inputClass(errors.message)} resize-y`} {...fieldProps("message")} />
        </FormField>
      </div>

      {/* Consent checkbox */}
      <div className="mt-6">
        <label htmlFor="consent" className="flex items-start gap-3 text-[0.95rem] leading-[1.6] text-navy">
          <input type="checkbox" className="mt-1 size-4 shrink-0 accent-teal" {...fieldProps("consent")} />
          <span>
            {t("contact.consent")}{" "}
            <LangLink to="privacy-policy" className="font-semibold text-teal hover:underline">
              {t("contact.privacyPolicy")}
            </LangLink>
            .
          </span>
        </label>
        {errors.consent && (
          <p id="consent-error" className="mt-1.5 text-[0.85rem] text-red-600">
            {errors.consent.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="mt-6 rounded-md bg-teal px-5 py-3 text-[1rem] font-semibold text-white transition-colors hover:bg-teal-dark disabled:opacity-60"
      >
        {isPending ? t("contact.sending") : t("buttons.sendMessage")}
      </button>
    </form>
  );
};

export default ContactForm;
