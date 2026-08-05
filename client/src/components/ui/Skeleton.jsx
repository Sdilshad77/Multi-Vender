const Skeleton = ({ rows = 3, className = "" }) => (
  <div className={`space-y-3 ${className}`}>
    {[...Array(rows)].map((_, i) => (
      <div key={i} className="skeleton h-14 w-full rounded-xl" />
    ))}
  </div>
);

export default Skeleton;