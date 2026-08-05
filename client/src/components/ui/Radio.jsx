const Radio = ({ name, checked, onChange, label, description, disabled }) => (
  <label
    className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition-all ${
      checked
        ? "border-primary bg-primary-faint"
        : "border-edge hover:border-edge-strong hover:bg-canvas"
    } ${disabled ? "cursor-not-allowed opacity-60" : ""}`}
  >
    <input
      type="radio"
      name={name}
      checked={checked}
      onChange={() => onChange?.()}
      disabled={disabled}
      className="mt-0.5 h-4 w-4 flex-shrink-0 accent-primary"
    />
    <span>
      <span className={`block text-sm font-semibold ${checked ? "text-primary-hover" : "text-body-strong"}`}>
        {label}
      </span>
      {description && <span className="mt-0.5 block text-xs text-body">{description}</span>}
    </span>
  </label>
);

export default Radio;