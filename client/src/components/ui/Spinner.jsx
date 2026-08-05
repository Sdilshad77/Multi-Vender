import { Loader2 } from "lucide-react";

export const Spinner = ({ size = "md", className = "" }) => {
  const sizes = { sm: "h-4 w-4", md: "h-6 w-6", lg: "h-9 w-9" };
  return <Loader2 size={undefined} className={`${sizes[size]} animate-spin text-primary ${className}`} />;
};

export const PageLoader = ({ label = "Loading…" }) => (
  <div className="flex min-h-[60vh] flex-col items-center justify-center gap-3">
    <Spinner size="lg" />
    <p className="text-sm font-medium text-body">{label}</p>
  </div>
);

export const InlineLoader = ({ label = "Loading…" }) => (
  <div className="flex items-center justify-center gap-2 py-10">
    <Spinner size="sm" />
    <p className="text-sm text-body">{label}</p>
  </div>
);

export default Spinner;