import { useEffect, useState } from "react";
import { Outlet, NavLink, Link, useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  LayoutDashboard,
  LogOut,
  Menu,
  Package,
  Settings,
  MessageSquare,
  Store,
  Tags,
  User as UserIcon,
  UserCheck,
  X,
} from "lucide-react";
import Logo from "../ui/Logo";
import Avatar from "../ui/Avatar";
import { logout } from "../../features/auth/authSlice";

const roleNav = {
  buyer: [
    { to: "/buyer", label: "Dashboard", icon: LayoutDashboard, end: true },
    { to: "/buyer/inquiries", label: "My Inquiries", icon: MessageSquare },
    { to: "/profile", label: "My Profile", icon: UserIcon },
  ],
  supplier: [
    { to: "/supplier", label: "Dashboard", icon: LayoutDashboard, end: true },
    { to: "/supplier/products", label: "My Products", icon: Package },
    { to: "/supplier/inquiries", label: "Inquiries", icon: MessageSquare },
    { to: "/supplier/profile", label: "Supplier Profile", icon: Store },
    { to: "/profile", label: "Account", icon: UserIcon },
  ],
admin: [
    { to: "/admin", label: "Overview", icon: LayoutDashboard, end: true },
    { to: "/admin/users", label: "Users", icon: UserCheck },
    { to: "/admin/suppliers", label: "Suppliers", icon: Store },
    { to: "/admin/products", label: "Products", icon: Package },
    { to: "/admin/categories", label: "Categories", icon: Tags },
  ],
};

const SidebarContent = ({ user, onNavigate }) => {
  const nav = roleNav[user?.role] || roleNav.buyer;
  return (
    <>
      <div className="flex h-16 flex-shrink-0 items-center justify-between border-b border-sidebar-edge px-5">
        <Logo dark />
        <button
          className="flex h-8 w-8 items-center justify-center rounded-lg text-sidebar-muted lg:hidden"
          onClick={onNavigate}
          aria-label="Close sidebar"
        >
          <X size={18} />
        </button>
      </div>

      <nav className="flex-1 space-y-6 overflow-y-auto px-3 py-6">
        <div>
          <p className="nav-section-label">Menu</p>
          <div className="space-y-1">
            {nav.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={onNavigate}
                className={({ isActive }) => `nav-item ${isActive ? "nav-item-active" : ""}`}
              >
                <item.icon size={16} className="flex-shrink-0" />
                {item.label}
              </NavLink>
            ))}
          </div>
        </div>

        <div>
          <p className="nav-section-label">Marketplace</p>
          <div className="space-y-1">
            <NavLink to="/" className="nav-item">
              Browse Products
            </NavLink>
            <NavLink to="/suppliers" className="nav-item">
              Browse Suppliers
            </NavLink>
          </div>
        </div>
      </nav>

      <div className="flex-shrink-0 border-t border-sidebar-edge p-4">
        <div className="flex items-center gap-3 rounded-xl px-2 py-2">
          <Avatar name={user?.name || user?.email || "U"} size="h-9 w-9" />
          <div className="min-w-0">
            <p className="truncate text-sm font-bold text-surface">{user?.name}</p>
            <p className="truncate text-[11px] text-sidebar-muted">{user?.role}</p>
          </div>
        </div>
      </div>
    </>
  );
};

const DashboardLayout = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useSelector((state) => state.auth);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => setSidebarOpen(false), [location.pathname]);

  return (
    <div className="min-h-screen bg-canvas">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 flex-col bg-sidebar lg:flex">
        <SidebarContent user={user} onNavigate={() => {}} />
      </aside>

      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-sidebar/60 backdrop-blur-sm"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="absolute inset-y-0 left-0 flex w-72 max-w-[85vw] flex-col bg-sidebar shadow-pop-lg">
            <SidebarContent user={user} onNavigate={() => setSidebarOpen(false)} />
          </aside>
        </div>
      )}

      <div className="lg:pl-64">
        <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-edge bg-surface/90 px-4 backdrop-blur-md sm:px-6">
          <button
            className="flex h-10 w-10 items-center justify-center rounded-xl text-body-strong transition-colors hover:bg-canvas lg:hidden"
            onClick={() => setSidebarOpen(true)}
            aria-label="Open sidebar"
          >
            <Menu size={20} />
          </button>
          <h1 className="hidden text-sm font-bold text-heading sm:block">
            Welcome back{user?.name ? `, ${user.name.split(" ")[0]}` : ""}
          </h1>
          <div className="ml-auto flex items-center gap-2">
            <button
              onClick={async () => {
                await dispatch(logout());
                navigate("/");
              }}
              className="flex h-10 items-center gap-2 rounded-xl px-4 text-sm font-bold text-danger transition-colors hover:bg-danger-faint"
            >
              <LogOut size={15} />
              <span className="hidden sm:inline">Sign out</span>
            </button>
          </div>
        </header>

        <main className="page-wrap flex min-h-[calc(100vh-4rem)] flex-col py-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;

