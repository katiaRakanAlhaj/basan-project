/** Placeholder badge for content that is not confirmed yet (value is null). */
const ToConfirm = ({ className = "", children = "[To Confirm]" }) => (
  <span
    className={`inline-block rounded border border-confirm-text/20 bg-confirm px-1.5 py-0.5 text-[0.75rem] font-semibold text-confirm-text ${className}`}
  >
    {children}
  </span>
);

export default ToConfirm;
