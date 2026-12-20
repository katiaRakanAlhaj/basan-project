/** Shared look for text inputs, selects and textareas. Red border when there is an error. */
export const inputClass = (hasError) =>
  `w-full rounded-md border bg-white px-4 py-3 text-[1rem] text-navy outline-none transition-colors focus:border-teal ${
    hasError ? "border-red-500" : "border-line"
  }`;
