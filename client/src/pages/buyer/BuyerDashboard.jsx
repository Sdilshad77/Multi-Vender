import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { ArrowRight, MessageSquare, PackageSearch, Store } from "lucide-react";
import { fetchMyInquiries } from "../../features/inquiries/inquiriesSlice";
import { fetchProducts } from "../../features/products/productsSlice";
import { fetchSuppliers } from "../../features/suppliers/suppliersSlice";
import StatsCard from "../../components/ui/StatsCard";
import Badge from "../../components/ui/Badge";
import { timeAgo, formatCurrency } from "../../utils/format";

const BuyerDashboard = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { myInquiries, myStatus } = useSelector((state) => state.inquiries);
  const { products, status: productsStatus } = useSelector((state) => state.products);
  const { suppliers } = useSelector((state) => state.suppliers);

  useEffect(() => {
    dispatch(fetchMyInquiries());
    dispatch(fetchProducts({ page: 1, limit: 6 }));
    dispatch(fetchSuppliers());
  }, [dispatch]);

  const recent = myInquiries.slice(0, 5);

  return (
    <>
      <div className="mb-8">
        <span className="eyebrow">Buyer workspace</span>
        <h1 className="section-title mt-3">Hi {user?.name?.split(" ")[0]}, welcome back</h1>
        <p className="section-subtitle mx-0 mt-2">
          Track your inquiries and discover new wholesale opportunities.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatsCard icon={MessageSquare} label="Total inquiries" value={myInquiries.length} color="blue" loading={myStatus === "loading"} />
        <StatsCard icon={MessageSquare} label="Pending replies" value={myInquiries.filter((i) => i.status === "Pending").length} color="amber" loading={myStatus === "loading"} />
        <StatsCard icon={PackageSearch} label="Replied" value={myInquiries.filter((i) => i.status === "Replied").length} color="green" loading={myStatus === "loading"} />
        <StatsCard icon={Store} label="Verified suppliers" value={suppliers.filter((s) => s.isVerified).length} color="purple" />
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-[1.5fr_1fr]">
        <div className="card card-pad">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="panel-title">Recent inquiries</h2>
            <Link
              to="/buyer/inquiries"
              className="inline-flex items-center gap-1 text-xs font-bold text-primary hover:text-primary-hover"
            >
              View all <ArrowRight size={13} />
            </Link>
          </div>

          {myStatus === "loading" ? (
            <div className="space-y-3">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="skeleton h-16 w-full rounded-xl" />
              ))}
            </div>
          ) : recent.length === 0 ? (
            <p className="py-8 text-center text-sm text-muted">
              You haven't sent any inquiries yet.
            </p>
          ) : (
            <div className="space-y-2">
              {recent.map((inquiry) => (
                <div
                  key={inquiry._id}
                  className="flex items-center justify-between gap-3 rounded-xl border border-line p-3.5"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-heading">
                      {inquiry.product?.productName || "Product"}
                    </p>
                    <p className="mt-0.5 text-xs text-muted">
                      {inquiry.supplier?.companyName || "Supplier"} · {timeAgo(inquiry.createdAt)}
                    </p>
                  </div>
                  <div className="flex flex-shrink-0 items-center gap-2">
                    <span className="text-xs font-bold text-price">
                      {formatCurrency(inquiry.product?.price)}
                    </span>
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
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="card card-pad">
          <h2 className="panel-title mb-4">Trending on TradeHub</h2>
          {productsStatus === "loading" ? (
            <div className="space-y-3">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="skeleton h-16 w-full rounded-xl" />
              ))}
            </div>
          ) : products.length === 0 ? (
            <p className="py-6 text-center text-sm text-muted">No products yet.</p>
          ) : (
            <div className="space-y-2">
              {products.slice(0, 4).map((p) => (
                <Link
                  key={p._id}
                  to={`/products/${p._id}`}
                  className="flex items-center gap-3 rounded-xl border border-line p-3 transition-colors hover:border-primary-soft hover:bg-canvas"
                >
                  <div className="h-12 w-12 flex-shrink-0 overflow-hidden rounded-lg bg-surface-alt">
                    {p.images?.[0]?.url ? (
                      <img src={p.images[0].url} alt="" className="h-full w-full object-cover" />
                    ) : null}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-body-strong">{p.productName}</p>
                    <p className="text-xs font-semibold text-price">{formatCurrency(p.price)}</p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default BuyerDashboard;
