import LangLink from "./LangLink";

const variants = {
  primary: "bg-teal text-white hover:bg-teal-dark",
  outline: "bg-white text-navy border border-line hover:border-navy/30",
  white: "bg-white text-navy hover:bg-white/90",
};

const sizes = {
  md: "px-5 py-3 text-[1rem]",
  sm: "px-4 py-2 text-[0.9rem]",
};

/** Link styled as a button. */
const Button = ({ to, variant = "primary", size = "md", className = "", children }) => (
  <LangLink
    to={to}
    className={`inline-flex items-center justify-center rounded-md font-semibold transition-colors ${variants[variant]} ${sizes[size]} ${className}`}
  >
    {children}
  </LangLink>
);

export default Button;
