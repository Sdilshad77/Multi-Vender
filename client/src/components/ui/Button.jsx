import { Link } from "react-router-dom";
import { Loader2 } from "lucide-react";

const variants = {
  primary:
    "bg-primary text-surface shadow-card-sm hover:bg-primary-hover active:bg-primary-active focus-visible:ring-2 focus-visible:ring-primary/40",
  secondary:
    "bg-surface text-body-strong border border-edge-strong shadow-card-sm hover:border-body-mid hover:bg-canvas hover:text-heading",
  outline:
    "bg-transparent text-primary border border-primary/40 hover:border-primary hover:bg-primary-faint",
  ghost: "text-body-mid hover:bg-surface-alt hover:text-heading",
  danger: "bg-danger text-surface shadow-card-sm hover:bg-danger-hover focus-visible:ring-2 focus-visible:ring-danger/40",
  dangerOutline:
    "bg-transparent text-danger border border-danger/40 hover:border-danger hover:bg-danger-faint",
  dark: "bg-sidebar text-surface shadow-card-sm hover:bg-sidebar-hover",
};

const sizes = {
  sm: "h-9 px-3.5 text-xs rounded-lg",
  md: "h-11 px-5 text-sm",
  lg: "h-12 px-6 text-sm",
  iconSm: "h-9 w-9 rounded-lg",
  icon: "h-11 w-11",
};

const base =
  "inline-flex items-center justify-center gap-2 font-semibold whitespace-nowrap rounded-xl transition-all duration-150 active:translate-y-px active:brightness-95 disabled:opacity-60 disabled:pointer-events-none select-none";

const Button = ({
  variant = "primary",
  size = "md",
  loading = false,
  disabled = false,
  to,
  type,
  className = "",
  children,
  ...props
}) => {
  const cls = `${base} ${variants[variant]} ${sizes[size]} ${className}`;

  if (to) {
    return (
      <Link to={to} aria-disabled={disabled} className={cls} {...props}>
        {loading && <Loader2 size={16} className="animate-spin" />}
        {children}
      </Link>
    );
  }

  return (
    <button type={type || "button"} disabled={disabled || loading} className={cls} {...props}>
      {loading && <Loader2 size={16} className="animate-spin" />}
      {children}
    </button>
  );
};

export default Button;