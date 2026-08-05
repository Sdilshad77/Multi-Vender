const Checkbox = ({ label, checked, onChange, error, disabled, className = "" }) => (
  <label
    className={`flex w-fit cursor-pointer items-center gap-2.5 text-sm text-body-strong ${
      disabled ? "cursor-not-allowed opacity-60" : ""
    } ${className}`}
  >
    <input
      type="checkbox"
      checked={checked}
      onChange={(e) => onChange?.(e.target.checked)}
      disabled={disabled}
      className="h-4 w-4 flex-shrink-0 rounded border-edge-strong accent-primary"
    />
    <span>{label}</span>
    {error && <span className="text-xs font-medium text-danger">{error}</span>}
  </label>
);

export default Checkbox;