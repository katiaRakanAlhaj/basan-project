import { FiArrowRight } from "react-icons/fi";
import LangLink from "./LangLink";

/** Text link with an arrow (arrow flips in RTL). */
const ArrowLink = ({ to, className = "text-teal", children }) => (
  <LangLink
    to={to}
    className={`group inline-flex items-center gap-2 text-[0.95rem] font-semibold ${className}`}
  >
    {children}
    <FiArrowRight className="transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
  </LangLink>
);

export default ArrowLink;
