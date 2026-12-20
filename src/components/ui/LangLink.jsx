import { Link, NavLink } from "react-router-dom";
import useLangPath from "./useLangPath";

/** <Link> that adds the language prefix. Use `nav` to get NavLink (active state). */
const LangLink = ({ to = "", nav = false, ...props }) => {
  const toPath = useLangPath();
  if (nav) return <NavLink to={toPath(to)} end={to === ""} {...props} />;
  return <Link to={toPath(to)} {...props} />;
};

export default LangLink;
