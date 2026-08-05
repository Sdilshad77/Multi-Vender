import { useId } from "react";
import { motion } from "framer-motion";

const Tabs = ({ tabs = [], active, onChange }) => {
  const id = useId();

  return (
    <div
      role="tablist"
      className="inline-flex flex-wrap gap-1 rounded-xl border border-edge bg-surface p-1 shadow-card-sm"
    >
      {tabs.map((tab) => {
        const value = typeof tab === "object" ? tab.value : tab;
        const label = typeof tab === "object" ? tab.label : tab;
        const count = typeof tab === "object" ? tab.count : undefined;
        const isActive = active === value;
        return (
          <button
            key={value}
            role="tab"
            id={`${id}-tab-${value}`}
            aria-selected={isActive}
            aria-controls={`${id}-panel-${value}`}
            onClick={() => onChange(value)}
            className={`relative flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
              isActive ? "text-surface" : "text-body-mid hover:bg-canvas"
            }`}
          >
            {isActive && (
              <motion.span
                layoutId={`${id}-tab-pill`}
                transition={{ type: "spring", stiffness: 500, damping: 40 }}
                className="absolute inset-0 rounded-lg bg-primary shadow-card-sm"
              />
            )}
            <span className="relative z-10">{label}</span>
            {count !== undefined && (
              <span
                className={`relative z-10 rounded-full px-2 py-0.5 text-xs font-bold ${
                  isActive ? "bg-surface/20 text-surface" : "bg-surface-alt text-body"
                }`}
              >
                {count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
};

export default Tabs;