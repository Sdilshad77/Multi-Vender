import { useEffect, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import {
  LayoutDashboard,
  LogOut,
  Menu,
  PackageSearch,
  Search,
  ShieldCheck,
  Store,
  User,
  X,
} from "lucide-react";
import Logo from "../ui/Logo";
import Dropdown, { DropdownItem } from "../ui/Dropdown";
import Avatar from "../ui/Avatar";
import { logout } from "../../features/auth/authSlice";

const guestLinks = [
  { to: "/", label: "Home" },
  { to: "/products", label: "Products" },
  { to: "/suppliers", label: "Suppliers" },
  { to: "/register", label: "Become a Supplier" },
];

const Navbar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { user, isAuthenticated } = useSelector((state) => state.auth);
  const categories = useSelector((state) => state.categories?.categories || []);
  const [query, setQuery] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => setMobileOpen(false), [location.pathname]);

  const dashboardPath = user?.role === "admin" ? "/admin" : user?.role === "supplier" ? "/supplier" : "/buyer";

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) navigate(`/products?search=${encodeURIComponent(query.trim())}`);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-edge bg-surface/90 backdrop-blur-md">
      <div className="page-wrap flex h-16 items-center gap-2 sm:gap-4">
        <Logo />

        <nav className="ml-4 hidden items-center gap-1 lg:flex">
          {guestLinks.slice(0, 3).map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${
                  isActive ? "text-primary" : "text-body-strong hover:text-primary"
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
          {categories.length > 0 && (
            <Dropdown
              button={
                <>
                  <span className="flex items-center gap-1.5">Categories</span>
                </>
              }
            >
              {categories.slice(0, 8).map((c) => (
                <DropdownItem
                  key={c._id}
                  label={c.name}
                  onClick={() => navigate(`/products?category=${c._id}`)}
                />
              ))}
            </Dropdown>
          )}
        </nav>

        <form
          onSubmit={handleSearch}
          className="ml-auto hidden min-w-0 flex-1 items-center gap-2 rounded-xl border border-edge-strong bg-canvas px-3.5 py-2.5 transition-all focus-within:border-primary focus-within:bg-surface focus-within:ring-4 focus-within:ring-primary-soft md:flex md:max-w-md"
        >
          <Search size={16} className="flex-shrink-0 text-muted" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products, brands..."
            className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted"
          />
          <button type="submit" className="text-xs font-bold text-primary">
            Search
          </button>
        </form>

        <div className="ml-auto flex items-center gap-2 md:ml-0">
          {isAuthenticated ? (
            <>
              <Link
                to={dashboardPath}
                className="hidden items-center gap-2 rounded-xl bg-primary-faint px-3.5 py-2.5 text-sm font-bold text-primary-hover transition-colors hover:bg-primary-soft sm:flex"
              >
                <LayoutDashboard size={15} />
                Dashboard
              </Link>
              <Dropdown
                button={<Avatar name={user?.name || user?.email || "U"} size="h-9 w-9" />}
                width="w-64"
              >
                <div className="border-b border-line px-4 py-3">
                  <p className="truncate text-sm font-bold text-heading">{user?.name}</p>
                  <p className="mt-0.5 truncate text-xs text-muted">{user?.email}</p>
                  <span className="mt-2 inline-block rounded-full bg-primary-faint px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-primary-hover">
                    {user?.role}
                  </span>
                </div>
                <DropdownItem
                  icon={LayoutDashboard}
                  label="My Dashboard"
                  onClick={() => navigate(dashboardPath)}
                />
                <DropdownItem icon={User} label="My Profile" onClick={() => navigate("/profile")} />
                {user?.role === "supplier" && (
                  <DropdownItem
                    icon={Store}
                    label="Supplier Profile"
                    onClick={() => navigate("/supplier/profile")}
                  />
                )}
                <DropdownItem
                  icon={LogOut}
                  label="Sign Out"
                  danger
                  onClick={async () => {
                    await dispatch(logout());
                    navigate("/");
                  }}
                />
              </Dropdown>
            </>
          ) : (
            <div className="flex items-center gap-1.5 sm:gap-2">
              <Link
                to="/login"
                className="hidden rounded-xl px-3 py-2.5 text-sm font-bold text-body-strong transition-colors hover:text-primary sm:block"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="whitespace-nowrap rounded-xl bg-primary px-3 py-2.5 text-sm font-bold text-surface shadow-card-sm transition-colors hover:bg-primary-hover sm:px-4"
              >
                Sign Up
              </Link>
            </div>
          )}
        </div>

        <button
          className="ml-auto flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl text-body-strong transition-colors hover:bg-canvas lg:hidden"
          onClick={() => setMobileOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-edge bg-surface lg:hidden">
          <div className="page-wrap space-y-1 py-3">
            <form onSubmit={handleSearch} className="mb-2 flex items-center gap-2 rounded-xl border border-edge-strong bg-canvas px-3.5 py-2.5">
              <Search size={16} className="text-muted" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search products..."
                className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted"
              />
              <button type="submit" className="text-xs font-bold text-primary">
                Go
              </button>
            </form>
            {isAuthenticated && (
              <NavLink
                to={dashboardPath}
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2 rounded-lg bg-primary-faint px-3 py-2.5 text-sm font-bold text-primary-hover"
              >
                <LayoutDashboard size={15} /> My Dashboard
              </NavLink>
            )}
            {guestLinks.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                onClick={() => setMobileOpen(false)}
                className="block rounded-lg px-3 py-2.5 text-sm font-semibold text-body-strong transition-colors hover:bg-canvas"
              >
                {l.label}
              </NavLink>
            ))}
            {!isAuthenticated && (
              <NavLink
                to="/login"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-semibold text-body-strong transition-colors hover:bg-canvas"
              >
                <User size={15} /> Login
              </NavLink>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;

