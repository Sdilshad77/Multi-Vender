import { useEffect } from "react";
import { Outlet, Link, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import Logo from "../ui/Logo";

const AuthLayout = ({ variant = "login" }) => {
  const navigate = useNavigate();
  const { isAuthenticated, user } = useSelector((state) => state.auth);

  useEffect(() => {
    if (isAuthenticated) {
      navigate(
        user?.role === "admin" ? "/admin" : user?.role === "supplier" ? "/supplier" : "/buyer",
        { replace: true },
      );
    }
  }, [isAuthenticated, user, navigate]);

  return (
    <div className="bg-mesh flex min-h-screen">
      <div className="relative hidden w-1/2 overflow-hidden bg-sidebar lg:block">
        <div className="absolute inset-0 bg-mesh opacity-10" />
        <div className="relative flex h-full flex-col justify-between p-12">
          <Logo dark />
          <div>
            <h2 className="max-w-md text-4xl font-black leading-tight tracking-tight text-surface">
              The B2B marketplace built for {variant === "login" ? "trusted trading." : "growing businesses."}
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-sidebar-muted">
              Verified suppliers, transparent pricing, and inquiries that turn
              into orders — all in one place.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-4">
            {[
              { value: "1,200+", label: "Products" },
              { value: "80+", label: "Suppliers" },
              { value: "24h", label: "Response" },
            ].map((s) => (
              <div key={s.label} className="rounded-2xl border border-sidebar-edge bg-sidebar-hover/60 p-4">
                <p className="text-xl font-black text-surface">{s.value}</p>
                <p className="mt-1 text-xs text-sidebar-muted">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex w-full flex-col lg:w-1/2">
        <div className="flex items-center justify-between px-6 py-5 lg:px-12">
          <Link to="/" className="lg:hidden">
            <Logo />
          </Link>
          <Link
            to="/"
            className="ml-auto text-sm font-semibold text-body-strong transition-colors hover:text-primary"
          >
            ← Back to home
          </Link>
        </div>
        <div className="flex flex-1 items-center justify-center px-6 pb-16 lg:px-12">
          <div className="w-full max-w-md">
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;

