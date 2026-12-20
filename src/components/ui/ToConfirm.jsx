import { useTranslation } from "react-i18next";

/** Placeholder badge for content that is not confirmed yet (value is null). */
const ToConfirm = ({ className = "" }) => {
  const { t } = useTranslation();

  return (
    <span
      className={`inline-block rounded border border-confirm-text/20 bg-confirm px-1.5 py-0.5 text-[0.75rem] font-semibold text-confirm-text ${className}`}
    >
      {t("common.toConfirm")}
    </span>
  );
};

export default ToConfirm;
