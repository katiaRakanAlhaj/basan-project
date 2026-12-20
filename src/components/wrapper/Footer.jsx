import { Fragment } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import Container from "../ui/Container";
import LangLink from "../ui/LangLink";
import ToConfirm from "../ui/ToConfirm";
import Logo from "./Logo";
import { footerData } from "./data/layoutData";

const FooterLink = ({ link }) => {
  const className = "text-[0.92rem] text-white/85 transition-colors hover:text-white";

  if (link.external) {
    return link.href ? (
      <a href={link.href} target="_blank" rel="noreferrer" className={className}>
        {link.label}
      </a>
    ) : (
      <span className={`${className} inline-flex flex-wrap items-center gap-1.5`}>
        {link.label} <ToConfirm />
      </span>
    );
  }

  return (
    <LangLink to={link.to} className={className}>
      {link.label}
    </LangLink>
  );
};

/** "English | العربية" – keeps the current page, swaps the language prefix. */
const LanguageSwitch = ({ languages }) => {
  const { lang } = useParams();
  const { pathname, search } = useLocation();

  return (
    <div className="flex items-center gap-2 text-[0.92rem]">
      {languages.map((l, i) => (
        <Fragment key={l.code}>
          {i > 0 && <span className="text-white/40">|</span>}
          <Link
            to={pathname.replace(/^\/(en|ar)/, `/${l.code}`) + search}
            className={l.code === lang ? "font-semibold text-white" : "text-white/60 hover:text-white"}
          >
            {l.label}
          </Link>
        </Fragment>
      ))}
    </div>
  );
};

const Footer = () => {
  const { tagline, paragraphs, columns, copyright, legal, languages } = footerData;

  return (
    <footer className="bg-navy-deep text-white">
      <Container className="grid gap-10 py-16 md:grid-cols-2 lg:grid-cols-[1.35fr_1fr_1fr_0.55fr]">
        <div className="max-w-[23rem]">
          <Logo light />
          <p className="mt-6 font-serif text-[1.3rem] leading-[1.35]">{tagline}</p>
          {paragraphs.map((p, i) => (
            <p key={i} className="mt-4 text-[0.92rem] leading-[1.6] text-white/70">
              {p}
            </p>
          ))}
        </div>

        {columns.map((col) => (
          <div key={col.id}>
            <h4 className="font-serif text-[0.85rem] font-semibold uppercase tracking-[0.15em] text-white/55">
              {col.title}
            </h4>
            <ul className="mt-5 space-y-3">
              {col.links.map((link) => (
                <li key={link.id}>
                  <FooterLink link={link} />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Container>

      <div className="border-t border-white/10">
        <Container className="flex flex-col gap-4 py-6 text-[0.92rem] lg:flex-row lg:items-center lg:justify-between">
          <p className="text-white/70">{copyright}</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            {legal.map((item) =>
              item.to ? (
                <LangLink key={item.id} to={item.to} className="text-white/70 hover:text-white">
                  {item.label}
                </LangLink>
              ) : (
                <span key={item.id} className="inline-flex items-center gap-1.5 text-white/70">
                  {item.label} {item.value ?? <ToConfirm />}
                </span>
              ),
            )}
            <LanguageSwitch languages={languages} />
          </div>
        </Container>
      </div>
    </footer>
  );
};

export default Footer;
