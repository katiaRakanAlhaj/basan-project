import { useTranslation } from "react-i18next";

/** Loading spinner shown while page data is being fetched. */
export const PageLoader = () => (
  <div className="flex min-h-[60vh] items-center justify-center">
    <span className="size-10 animate-spin rounded-full border-4 border-line border-t-teal" />
  </div>
);

/** Message shown when page data failed to load. */
export const PageError = () => {
  const { t } = useTranslation();
  return <p className="py-32 text-center text-ink">{t("common.loadError")}</p>;
};
