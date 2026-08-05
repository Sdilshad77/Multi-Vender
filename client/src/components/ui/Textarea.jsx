import { forwardRef } from "react";

const Textarea = forwardRef(
  ({ label, error, hint, rows = 4, className = "", id, ...props }, ref) => {
    const inputId =
      id || (label ? label.toLowerCase().replace(/\s+/g, "-") : undefined);

    return (
      <div className="w-full">
        {label && (
          <label htmlFor={inputId} className="label">
            {label}
          </label>
        )}
        <textarea
          id={inputId}
          ref={ref}
          rows={rows}
          className={`field h-auto resize-y py-3.5 ${error ? "field-error" : ""} ${className}`}
          {...props}
        />
        {error && <p className="mt-1.5 text-xs font-medium text-danger">{error}</p>}
        {!error && hint && <p className="field-hint">{hint}</p>}
      </div>
    );
  },
);

Textarea.displayName = "Textarea";

export default Textarea;