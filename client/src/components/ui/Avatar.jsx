const avatarColors = [
  "bg-primary",
  "bg-primary-hover",
  "bg-primary",
  "bg-success",
  "bg-warning",
  "bg-danger",
  "bg-primary",
  "bg-success",
];

export const getInitials = (name = "") => {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0][0].toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
};

const Avatar = ({ name, src, size = "h-10 w-10", rounded = "rounded-full", className = "" }) => {
  const colorIndex = [...(name || "")].reduce(
    (sum, ch) => sum + ch.charCodeAt(0),
    0,
  ) % avatarColors.length;

  if (src) {
    return (
      <img
        src={src}
        alt={name || "Avatar"}
        className={`${size} ${rounded} flex-shrink-0 object-cover ${className}`}
      />
    );
  }

  return (
    <div
      className={`${size} ${rounded} ${avatarColors[colorIndex]} flex flex-shrink-0 items-center justify-center text-surface ${className}`}
    >
      <span className="text-sm font-bold">{getInitials(name)}</span>
    </div>
  );
};

export default Avatar;