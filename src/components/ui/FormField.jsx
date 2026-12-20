/**
 * Label + input + error message.
 * `children` is the input/select/textarea; give it the same `id` as `htmlFor`
 * and aria-describedby={`${htmlFor}-error`} so the error is read out.
 */
const FormField = ({ label, htmlFor, required = false, error, className = "", children }) => (
  <div className={className}>
    <label htmlFor={htmlFor} className="mb-2 block text-[0.92rem] font-semibold text-navy">
      {label}
      {required && <span className="ms-1 text-teal">*</span>}
    </label>
    {children}
    {error && (
      <p id={`${htmlFor}-error`} className="mt-1.5 text-[0.85rem] text-red-600">
        {error}
      </p>
    )}
  </div>
);

export default FormField;
