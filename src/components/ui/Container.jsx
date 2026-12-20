/** Centered page width used by every section. */
const Container = ({ className = "", children }) => (
  <div className={`mx-auto w-full max-w-[75rem] px-6 ${className}`}>{children}</div>
);

export default Container;
