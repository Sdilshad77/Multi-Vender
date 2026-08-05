const badgeStyles = {
  blue: "bg-primary-faint text-primary-hover",
  green: "bg-success-faint text-success-hover",
  amber: "bg-warning-faint text-warning-hover",
  red: "bg-danger-faint text-danger-hover",
  purple: "bg-primary-faint text-primary-hover",
  slate: "bg-surface-alt text-body-mid",
};

const dotColors = {
  blue: "bg-primary",
  green: "bg-success",
  amber: "bg-warning",
  red: "bg-danger",
  purple: "bg-primary",
  slate: "bg-body",
};

const Badge = ({ color = "slate", dot = false, className = "", children }) => (
  <span
    className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold leading-none tracking-wide ${badgeStyles[color]} ${className}`}
  >
    {dot && <span className={`h-1.5 w-1.5 rounded-full ${dotColors[color]}`} />}
    {children}
  </span>
);

export default Badge;