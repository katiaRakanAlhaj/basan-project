import LangLink from "../ui/LangLink";
import { brand } from "./data/layoutData";

const Logo = ({ light = false }) => (
  <LangLink to="" className={`text-[1rem] uppercase tracking-[0.2em] ${light ? "text-white" : "text-navy"}`}>
    <span className="font-bold">{brand.primary}</span>{" "}
    <span className={light ? "text-white/80" : "text-navy/70"}>{brand.secondary}</span>
  </LangLink>
);

export default Logo;
