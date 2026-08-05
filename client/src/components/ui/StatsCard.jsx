import useCountUp from "../../utils/useCountUp";

const accent = {
  blue: "bg-primary-faint text-primary-hover",
  green: "bg-success-faint text-success-hover",
  amber: "bg-warning-faint text-warning-hover",
  purple: "bg-primary-faint text-primary-hover",
  red: "bg-danger-faint text-danger-hover",
  slate: "bg-surface-alt text-body-mid",
};

const StatsCard = ({ icon: Icon, label, value, color = "blue", loading, hint }) => {
  const animated = useCountUp(value);

  return (
    <div className="kpi">
      <div className={`kpi-icon ${accent[color]}`}>
        <Icon size={20} strokeWidth={2.2} />
      </div>
      <div className="min-w-0">
        {loading ? (
          <div className="skeleton h-7 w-16 rounded" />
        ) : (
          <p className="text-2xl font-black tracking-tight text-heading">
            {animated.toLocaleString("en-IN")}
          </p>
        )}
        <p className="truncate text-xs font-medium text-body">{label}</p>
        {hint && <p className="mt-0.5 truncate text-[11px] font-medium text-muted">{hint}</p>}
      </div>
    </div>
  );
};

export default StatsCard;