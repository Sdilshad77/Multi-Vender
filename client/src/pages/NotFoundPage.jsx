import { Link } from "react-router-dom";
import { Compass } from "lucide-react";

const NotFoundPage = () => (
  <div className="page-wrap flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary-faint">
      <Compass size={28} className="text-primary" />
    </div>
    <p className="mt-6 text-6xl font-black tracking-tight text-heading">404</p>
    <h1 className="mt-2 text-xl font-bold text-heading">Page not found</h1>
    <p className="mt-2 max-w-sm text-sm text-body">
      The page you're looking for doesn't exist or has been moved.
    </p>
    <Link
      to="/"
      className="mt-6 inline-flex h-11 items-center rounded-xl bg-primary px-6 text-sm font-bold text-surface shadow-card-sm transition-colors hover:bg-primary-hover"
    >
      Back to home
    </Link>
  </div>
);

export default NotFoundPage;