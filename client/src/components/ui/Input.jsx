import { forwardRef } from "react";

const Input = forwardRef(
  ({ label, icon: Icon, error, hint, className = "", id, ...props }, ref) => {
    const inputId =
      id || (label ? label.toLowerCase().replace(/\s+/g, "-") : undefined);

    return (
      <div className="w-full">
        {label && (
          <label htmlFor={inputId} className="label">
            {label}
          </label>
        )}
        <div className="relative">
          {Icon && (
            <Icon
              size={16}
              className={`pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 ${
                error ? "text-danger" : "text-muted"
              }`}
            />
          )}
          <input
            id={inputId}
            ref={ref}
            className={`field ${Icon ? "pl-10" : ""} ${error ? "field-error" : ""} ${className}`}
            {...props}
          />
        </div>
        {error && <p className="mt-1.5 text-xs font-medium text-danger">{error}</p>}
        {!error && hint && <p className="field-hint">{hint}</p>}
      </div>
    );
  },
);

Input.displayName = "Input";

export default Input;