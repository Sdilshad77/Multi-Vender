import { Link } from "react-router-dom";
import { ShieldX } from "lucide-react";

const ForbiddenPage = () => (
  <div className="page-wrap flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-danger-faint">
      <ShieldX size={28} className="text-danger" />
    </div>
    <p className="mt-6 text-6xl font-black tracking-tight text-heading">403</p>
    <h1 className="mt-2 text-xl font-bold text-heading">Access denied</h1>
    <p className="mt-2 max-w-sm text-sm text-body">
      You don't have permission to view this page. Sign in with the right account type.
    </p>
    <div className="mt-6 flex gap-3">
      <Link
        to="/login"
        className="inline-flex h-11 items-center rounded-xl bg-primary px-6 text-sm font-bold text-surface shadow-card-sm transition-colors hover:bg-primary-hover"
      >
        Sign in
      </Link>
      <Link
        to="/"
        className="inline-flex h-11 items-center rounded-xl border border-edge-strong bg-surface px-6 text-sm font-bold text-body-strong transition-colors hover:border-primary hover:text-primary"
      >
        Go home
      </Link>
    </div>
  </div>
);

export default ForbiddenPage;