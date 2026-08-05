import { Link } from "react-router-dom";

const Logo = ({ dark = false, size = "md", to = "/" }) => (
  <Link
    to={to}
    className={`inline-flex shrink-0 items-center gap-2 font-black tracking-tight ${
      size === "lg" ? "text-xl" : "text-[17px] sm:text-lg"
    } ${dark ? "text-surface" : "text-heading"}`}
  >
    <span
      className={`flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-primary text-sm font-black text-surface shadow-card-sm ${
        size === "lg" ? "h-9 w-9 text-base" : ""
      }`}
    >
      T
    </span>
    Trade<span className="text-primary">Hub</span>
  </Link>
);

export default Logo;