import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Boxes, MessageCircle, Package, PackagePlus, Store } from "lucide-react";
import { fetchSupplierDashboard } from "../../features/suppliers/suppliersSlice";
import { fetchSupplierInquiries } from "../../features/inquiries/inquiriesSlice";
import StatsCard from "../../components/ui/StatsCard";
import Badge from "../../components/ui/Badge";
import { timeAgo } from "../../utils/format";

const SupplierDashboard = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { dashboard, dashboardStatus } = useSelector((state) => state.suppliers);
  const { profileExists, profileStatus } = useSelector((state) => state.suppliers);
  const { supplierInquiries, supplierStatus } = useSelector((state) => state.inquiries);

  useEffect(() => {
    dispatch(fetchSupplierDashboard());
    dispatch(fetchSupplierInquiries());
  }, [dispatch]);

  const loading = dashboardStatus === "loading";
  const d = dashboard || {};

  if (profileStatus === "succeeded" && !profileExists) {
    return (
      <div className="card card-pad text-center">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-faint">
          <Store size={26} className="text-primary" />
        </div>
        <h2 className="text-lg font-bold text-heading">Set up your company profile</h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-body">
          Before you can list products and receive inquiries, tell buyers who you
          are. It takes less than a minute.
        </p>
        <Link
          to="/supplier/profile"
          className="mt-5 inline-flex h-11 items-center rounded-xl bg-primary px-6 text-sm font-bold text-surface shadow-card-sm transition-colors hover:bg-primary-hover"
        >
          Create company profile
        </Link>
      </div>
    );
  }

  const recent = supplierInquiries.slice(0, 5);

  return (
    <>
      <div className="mb-8">
        <span className="eyebrow">Supplier workspace</span>
        <h1 className="section-title mt-3">Hi {user?.name?.split(" ")[0]}, welcome back</h1>
        <p className="section-subtitle mx-0 mt-2">
          Manage your catalogue, stock and buyer inquiries.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatsCard icon={Package} label="Total products" value={d.totalProducts} color="blue" loading={loading} />
        <StatsCard icon={Boxes} label="Total stock units" value={d.totalStock} color="purple" loading={loading} />
        <StatsCard icon={MessageCircle} label="Total inquiries" value={d.totalInquiries} color="amber" loading={loading} />
        <StatsCard icon={MessageCircle} label="Pending replies" value={d.pendingInquiries} color="red" loading={loading} />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="card card-pad">
          <p className="text-xs font-bold text-muted">Inquiry breakdown</p>
          <div className="mt-3 space-y-2.5">
            {[
              { label: "Pending", value: d.pendingInquiries, color: "amber" },
              { label: "Replied", value: d.repliedInquiries, color: "green" },
              { label: "Closed", value: d.closedInquiries, color: "slate" },
            ].map((row) => (
              <div key={row.label} className="flex items-center justify-between">
                <Badge color={row.color} dot>{row.label}</Badge>
                <span className="text-sm font-black text-heading">{row.value ?? 0}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="card card-pad sm:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="panel-title">Latest inquiries</h2>
            <Link
              to="/supplier/inquiries"
              className="text-xs font-bold text-primary hover:text-primary-hover"
            >
              View all
            </Link>
          </div>
          {supplierStatus === "loading" ? (
            <div className="space-y-3">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="skeleton h-14 w-full rounded-xl" />
              ))}
            </div>
          ) : recent.length === 0 ? (
            <p className="py-6 text-center text-sm text-muted">No inquiries yet.</p>
          ) : (
            <div className="space-y-2">
              {recent.map((inquiry) => (
                <div
                  key={inquiry._id}
                  className="flex items-center justify-between gap-3 rounded-xl border border-line p-3.5"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-heading">
                      {inquiry.buyer?.name || "Buyer"} asked about{" "}
                      {inquiry.product?.productName || "a product"}
                    </p>
                    <p className="mt-0.5 text-xs text-muted">{timeAgo(inquiry.createdAt)}</p>
                  </div>
                  <Badge
                    dot
                    color={
                      inquiry.status === "Replied"
                        ? "green"
                        : inquiry.status === "Closed"
                          ? "slate"
                          : "amber"
                    }
                  >
                    {inquiry.status}
                  </Badge>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <Link
          to="/supplier/products/new"
          className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-primary text-sm font-bold text-surface shadow-card-sm transition-colors hover:bg-primary-hover"
        >
          <PackagePlus size={17} /> Add new product
        </Link>
        <Link
          to="/supplier/profile"
          className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-xl border border-edge-strong bg-surface text-sm font-bold text-body-strong shadow-card-sm transition-colors hover:border-primary hover:text-primary"
        >
          Update company profile
        </Link>
      </div>
    </>
  );
};

export default SupplierDashboard;

