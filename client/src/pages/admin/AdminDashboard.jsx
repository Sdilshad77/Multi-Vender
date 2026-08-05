import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  Activity,
  ArrowRight,
  Boxes,
  MessageSquare,
  Package,
  Store,
  UserCheck,
  Users,
} from "lucide-react";
import { fetchAdminDashboard } from "../../features/admin/adminSlice";
import StatsCard from "../../components/ui/StatsCard";
import Badge from "../../components/ui/Badge";
import { timeAgo } from "../../utils/format";

const AdminDashboard = () => {
  const dispatch = useDispatch();
  const { dashboard, dashboardStatus } = useSelector((state) => state.admin);

  useEffect(() => {
    if (dashboardStatus === "idle") dispatch(fetchAdminDashboard());
  }, [dispatch, dashboardStatus]);

  const loading = dashboardStatus === "loading";
  const d = dashboard || {};

  return (
    <>
      <div className="mb-8">
        <span className="eyebrow">Admin console</span>
        <h1 className="section-title mt-3">Marketplace overview</h1>
        <p className="section-subtitle mx-0 mt-2">
          Everything happening across TradeHub, at a glance.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatsCard icon={Users} label="Total users" value={d.totalUsers} color="blue" loading={loading} />
        <StatsCard icon={UserCheck} label="Buyers" value={d.totalBuyers} color="green" loading={loading} />
        <StatsCard icon={Store} label="Suppliers" value={d.totalSuppliers} color="purple" loading={loading} />
        <StatsCard icon={Package} label="Products" value={d.totalProducts} color="amber" loading={loading} />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatsCard icon={MessageSquare} label="Total inquiries" value={d.totalInquiries} color="green" loading={loading} />
        <StatsCard
          icon={Activity}
          label="Pending approvals"
          value={d.pendingSuppliers}
          color="red"
          loading={loading}
          hint="Suppliers waiting for approval"
        />
        <div className="card card-pad flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-body">Quick actions</p>
            <Link
              to="/admin/suppliers"
              className="mt-1 inline-flex items-center gap-1 text-sm font-bold text-primary hover:text-primary-hover"
            >
              Review suppliers <ArrowRight size={14} />
            </Link>
          </div>
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-faint">
            <Boxes size={20} className="text-primary" />
          </div>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="card card-pad">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="panel-title">Recent suppliers</h2>
            <Link
              to="/admin/suppliers"
              className="inline-flex items-center gap-1 text-xs font-bold text-primary hover:text-primary-hover"
            >
              Manage <ArrowRight size={13} />
            </Link>
          </div>
          {loading ? (
            <div className="space-y-3">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="skeleton h-14 w-full rounded-xl" />
              ))}
            </div>
          ) : d.recentSuppliers?.length === 0 ? (
            <p className="py-6 text-center text-sm text-muted">No suppliers yet.</p>
          ) : (
            <div className="space-y-2">
              {d.recentSuppliers?.map((s) => (
                <div key={s._id} className="flex items-center justify-between gap-3 rounded-xl border border-line p-3.5">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-heading">{s.companyName}</p>
                    <p className="mt-0.5 text-xs text-muted">Joined {timeAgo(s.createdAt)}</p>
                  </div>
                  {s.isApproved ? (
                    <Badge color="green" dot>Approved</Badge>
                  ) : (
                    <Badge color="amber" dot>Pending</Badge>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="card card-pad">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="panel-title">Recent activity</h2>
          </div>
          {loading ? (
            <div className="space-y-3">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="skeleton h-10 w-full rounded-xl" />
              ))}
            </div>
          ) : d.recentActivity?.length === 0 ? (
            <p className="py-6 text-center text-sm text-muted">No recent activity.</p>
          ) : (
            <div className="space-y-3">
              {d.recentActivity?.map((a) => (
                <div key={a.id} className="flex items-start gap-3">
                  <span
                    className={`mt-1 h-2 w-2 flex-shrink-0 rounded-full ${
                      a.type === "supplier" ? "bg-primary" : "bg-success"
                    }`}
                  />
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-body-strong">{a.text}</p>
                    <p className="mt-0.5 text-xs text-muted">{timeAgo(a.createdAt)}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default AdminDashboard;

