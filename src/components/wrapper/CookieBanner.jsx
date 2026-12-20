import { useState } from "react";
import { useTranslation } from "react-i18next";
import Container from "../ui/Container";
import Button from "../ui/Button";

const STORAGE_KEY = "cookie-consent";

const CookieBanner = () => {
  const { t } = useTranslation();
  const [visible, setVisible] = useState(() => localStorage.getItem(STORAGE_KEY) !== "accepted");
  if (!visible) return null;

  const accept = () => {
    localStorage.setItem(STORAGE_KEY, "accepted");
    setVisible(false);
  };

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-line bg-white shadow-[0_-4px_20px_rgba(0,0,0,0.06)]">
      <Container className="flex flex-col gap-3 py-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[0.92rem] text-navy">{t("cookie.text")}</p>
        <div className="flex shrink-0 gap-2">
          <Button to="about" variant="outline" size="sm">
            {t("buttons.learnMore")}
          </Button>
          <button
            type="button"
            onClick={accept}
            className="rounded-md bg-teal px-4 py-2 text-[0.9rem] font-semibold text-white hover:bg-teal-dark"
          >
            {t("buttons.accept")}
          </button>
        </div>
      </Container>
    </div>
  );
};

export default CookieBanner;
