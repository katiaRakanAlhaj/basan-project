/** Centered page width used by every section. */
const Container = ({ className = "", children }) => (
  <div className={`mx-auto w-full container1 px-6 ${className}`}>{children}</div>
);

export default Container;
