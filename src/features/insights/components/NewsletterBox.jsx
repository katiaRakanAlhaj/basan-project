import { useMemo } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import toast from "react-hot-toast";
import { useTranslation } from "react-i18next";
import useSubscribeNewsletter from "../hook/useSubscribeNewsletter";

/** Newsletter sign-up: text (from data) + email field + Subscribe button. */
const NewsletterBox = ({ data }) => {
  const { t } = useTranslation();
  const { mutate, isPending } = useSubscribeNewsletter();

  // Rebuilt when the language changes so the error message is translated
  const schema = useMemo(
    () => z.object({ email: z.string().trim().email(t("newsletter.invalidEmail")) }),
    [t],
  );

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({ resolver: zodResolver(schema), defaultValues: { email: "" } });

  const onSubmit = (values) =>
    mutate(values, {
      onSuccess: () => {
        toast.success(t("newsletter.success"));
        reset();
      },
      onError: () => toast.error(t("newsletter.error")),
    });

  if (!data) return null;

  return (
    <div className="max-w-[40rem] rounded-xl border border-line p-6">
      <p className="text-[1.1rem] text-navy">{data.text}</p>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-5">
        <div className="flex flex-col gap-3 sm:flex-row">
          <input
            type="email"
            autoComplete="email"
            aria-label={t("newsletter.emailLabel")}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "newsletter-error" : undefined}
            {...register("email")}
            className={`min-w-0 flex-1 rounded-md border px-4 py-3 text-[1rem] text-navy outline-none transition-colors focus:border-teal ${
              errors.email ? "border-red-500" : "border-line"
            }`}
          />
          <button
            type="submit"
            disabled={isPending}
            className="rounded-md bg-teal px-5 py-3 text-[1rem] font-semibold text-white transition-colors hover:bg-teal-dark disabled:opacity-60"
          >
            {t("buttons.subscribe")}
          </button>
        </div>
        {errors.email && (
          <p id="newsletter-error" className="mt-2 text-[0.9rem] text-red-600">
            {errors.email.message}
          </p>
        )}
      </form>
    </div>
  );
};

export default NewsletterBox;
