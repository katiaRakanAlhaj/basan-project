import { useState } from "react";
import { useTranslation } from "react-i18next";
import { FiMenu, FiX } from "react-icons/fi";
import Container from "../ui/Container";
import Button from "../ui/Button";
import LangLink from "../ui/LangLink";
import Logo from "./Logo";
import { navData } from "./data/layoutData";

const NavbarMobile = () => {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const { links, cta } = navData;
  const close = () => setOpen(false);

  return (
    <nav className="w-full border-b border-line bg-white">
      <Container className="flex h-16 items-center justify-between">
        <Logo />
        <button
          type="button"
          aria-label={open ? t("nav.closeMenu") : t("nav.openMenu")}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="p-2 text-2xl text-navy"
        >
          {open ? <FiX /> : <FiMenu />}
        </button>
      </Container>

      {open && (
        <div className="border-t border-line">
          <Container className="py-4">
            <ul className="flex flex-col">
              {links.map((link) => (
                <li key={link.id}>
                  <LangLink
                    nav
                    to={link.to}
                    onClick={close}
                    className={({ isActive }) =>
                      `block py-3 text-[1.05rem] ${isActive ? "font-semibold text-teal" : "text-navy"}`
                    }
                  >
                    {t(link.labelKey)}
                  </LangLink>
                </li>
              ))}
            </ul>
            <div className="mt-4" onClick={close}>
              <Button to={cta.to} className="w-full">
                {t(cta.labelKey)}
              </Button>
            </div>
          </Container>
        </div>
      )}
    </nav>
  );
};

export default NavbarMobile;
