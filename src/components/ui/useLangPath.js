import { useParams } from "react-router-dom";

/** Builds "/en/market-entry" from "market-entry" using the current language. */
const useLangPath = () => {
  const { lang } = useParams();
  return (to = "") => `/${lang || "ar"}${to ? `/${to}` : ""}`;
};

export default useLangPath;
