import Container from "../ui/Container";
import Button from "../ui/Button";
import LangLink from "../ui/LangLink";
import Logo from "./Logo";
import { navData } from "./data/layoutData";

const Navbar = () => {
  const { links, cta } = navData;

  return (
    <nav className="w-full border-b border-line bg-white">
      <Container className="flex h-[4.5rem] items-center justify-between">
        <Logo />
        <ul className="flex items-center gap-6">
          {links.map((link) => (
            <li key={link.id}>
              <LangLink
                nav
                to={link.to}
                className={({ isActive }) =>
                  `text-[0.95rem] transition-colors hover:text-navy ${
                    isActive ? "font-medium text-navy" : "text-ink"
                  }`
                }
              >
                {link.label}
              </LangLink>
            </li>
          ))}
        </ul>
        <Button to={cta.to} size="sm">
          {cta.label}
        </Button>
      </Container>
    </nav>
  );
};

export default Navbar;
