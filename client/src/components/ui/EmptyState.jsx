const EmptyState = ({ icon: Icon, title, description, action, compact = false }) => (
  <div
    className={`card flex flex-col items-center justify-center text-center ${
      compact ? "p-8" : "px-6 py-14"
    }`}
  >
    <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-surface-alt">
      {Icon && <Icon size={26} className="text-body-mid" />}
    </div>
    <h3 className="text-base font-bold tracking-tight text-heading">{title}</h3>
    {description && (
      <p className="mt-1.5 max-w-sm text-sm leading-relaxed text-body">{description}</p>
    )}
    {action && <div className="mt-5">{action}</div>}
  </div>
);

export default EmptyState;