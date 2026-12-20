import { useTranslation } from "react-i18next";
import ToConfirm from "../../../components/ui/ToConfirm";

/** One line of the card: "Label value", or "Label [To Confirm]" when value is null. */
const InfoLine = ({ label, children, value }) => (
  <p className="flex flex-wrap items-center gap-1.5 text-[0.95rem] text-white/90">
    {label && <span>{label}</span>}
    {value ? children ?? value : <ToConfirm />}
  </p>
);

/** Dark card with the company's contact details (labels fixed, values from data). */
const ContactInfoCard = ({ data }) => {
  const { t } = useTranslation();
  if (!data) return null;
  const { title, streetAddress, city, email, phone, workingDays, workingHours } = data;

  return (
    <aside className="rounded-2xl bg-navy p-8 text-white">
      <h2 className="font-serif text-[1.65rem]">{title}</h2>
      <div className="mt-5 space-y-3">
        <InfoLine label={t("contact.info.streetAddress")} value={streetAddress} />
        {city && <p className="text-[0.95rem] text-white/90">{city}</p>}
        <InfoLine label={t("contact.info.email")} value={email}>
          <a href={`mailto:${email}`} dir="ltr" className="hover:underline">
            {email}
          </a>
        </InfoLine>
        <InfoLine label={t("contact.info.phone")} value={phone}>
          <a href={`tel:${phone?.replace(/\s/g, "")}`} dir="ltr" className="hover:underline">
            {phone}
          </a>
        </InfoLine>
        <InfoLine label={`${t("contact.info.workingHours")} ${workingDays ?? ""},`} value={workingHours} />
      </div>
    </aside>
  );
};

export default ContactInfoCard;
