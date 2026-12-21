import {
  createBrowserRouter,
  Outlet,
  redirect,
  useParams,
} from "react-router-dom";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import Home from "./pages/Home";
import Wrapper from "./components/wrapper/Wrapper";
import MarketEntry from "./pages/MarketEntry";
import LegalPartner from "./pages/LegalPartner";
import OurCompanies from "./pages/OurCompanies";
import Sectors from "./pages/Sectors";
import About from "./pages/About";
import Leadership from "./pages/Leadership";
import Insights from "./pages/Insights";
import Contact from "./pages/Contact";
import LegalPage from "./pages/LegalPage";

const SUPPORTED_LANGS = ["en", "ar"];
const DEFAULT_LANG = "ar";

function isSupported(lang) {
  return !!lang && SUPPORTED_LANGS.includes(lang);
}

function getSavedLanguage() {
  const stored = localStorage.getItem("language");
  return isSupported(stored) ? stored : DEFAULT_LANG;
}

function resolveLanguage(paramLang) {
  return isSupported(paramLang) ? paramLang : getSavedLanguage();
}

function applyLanguage(lang, i18n) {
  const isArabic = lang === "ar";
  const html = document.documentElement;

  if (i18n && i18n.language !== lang) {
    i18n.changeLanguage(lang);
  }
  html.lang = lang;
  html.dir = isArabic ? "rtl" : "ltr";
  localStorage.setItem("language", lang);
}

// ---------- Layouts ----------

function LanguageLayout() {
  const { lang } = useParams();
  const { i18n } = useTranslation();
  const activeLang = resolveLanguage(lang);

  useEffect(() => {
    applyLanguage(activeLang, i18n);
  }, [activeLang, i18n]);

  return (
    <>
      {/* Push notifications while the site is open (logged-in stores only) */}
      <Outlet />
    </>
  );
}

// ---------- Router ----------

export const router = createBrowserRouter([
  // 1. Exact root → single redirect, nothing else.
  {
    path: "/",
    loader: () => redirect(`/${getSavedLanguage()}`),
  },

  // 2. Language-scoped routes. NOT children of "/" — this is the key fix.
  {
    path: "/:lang",
    loader: ({ params, request }) => {
      if (!isSupported(params.lang)) {
        const { pathname, search } = new URL(request.url);
        throw redirect(`/${getSavedLanguage()}${pathname}${search}`);
      }
      return null;
    },
    element: <LanguageLayout />,
    children: [
   
      {
        element: <Wrapper />,
        children: [
          { index: true, element: <Home /> },
          { path: "market-entry", element: <MarketEntry /> },
          { path: "legal-partner", element: <LegalPartner /> },
          { path: "our-companies", element: <OurCompanies /> },
          { path: "sectors", element: <Sectors /> },
          { path: "about", element: <About /> },
          { path: "leadership", element: <Leadership /> },
          { path: "insights", element: <Insights /> },
          { path: "contact", element: <Contact /> },
          { path: "privacy-policy", element: <LegalPage slug="privacy-policy" /> },
          { path: "terms-of-use", element: <LegalPage slug="terms-of-use" /> },

        //   { path: "*", element: <PageNotFound /> },
        ],
      },
    ],
  },

  // 3. Catch-all unknown URL → saved lang
  {
    path: "*",
    loader: () => redirect(`/${getSavedLanguage()}`),
  },
]);
