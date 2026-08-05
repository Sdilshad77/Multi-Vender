import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { MessageSquare, PackageSearch } from "lucide-react";
import { fetchMyInquiries } from "../../features/inquiries/inquiriesSlice";
import Badge from "../../components/ui/Badge";
import EmptyState from "../../components/ui/EmptyState";
import ErrorState from "../../components/ui/ErrorState";
import { timeAgo, formatCurrency } from "../../utils/format";

const badgeColor = (status) =>
  status === "Replied" ? "green" : status === "Closed" ? "slate" : "amber";

const BuyerInquiriesPage = () => {
  const dispatch = useDispatch();
  const { myInquiries, myStatus, error } = useSelector((state) => state.inquiries);

  useEffect(() => {
    if (myStatus === "idle") dispatch(fetchMyInquiries());
  }, [dispatch, myStatus]);

  return (
    <>
      <div className="mb-8">
        <span className="eyebrow">Inquiry centre</span>
        <h1 className="section-title mt-3">My inquiries</h1>
        <p className="section-subtitle mx-0 mt-2">
          Every message you've sent to suppliers — with their replies.
        </p>
      </div>

      {myStatus === "loading" && (
        <div className="space-y-3">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="skeleton h-28 w-full rounded-2xl" />
          ))}
        </div>
      )}
      {myStatus === "failed" && (
        <ErrorState message={error} onRetry={() => dispatch(fetchMyInquiries())} />
      )}
      {myStatus === "succeeded" && myInquiries.length === 0 && (
        <EmptyState
          icon={MessageSquare}
          title="No inquiries yet"
          description="When you ask a supplier about a product, it shows up here."
          action={
            <Link
              to="/products"
              className="inline-flex h-10 items-center gap-2 rounded-xl bg-primary px-5 text-sm font-bold text-surface transition-colors hover:bg-primary-hover"
            >
              <PackageSearch size={15} /> Browse products
            </Link>
          }
        />
      )}
      {myStatus === "succeeded" && myInquiries.length > 0 && (
        <div className="space-y-4">
          {myInquiries.map((inquiry) => (
            <div key={inquiry._id} className="card card-pad">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-base font-bold text-heading">
                      {inquiry.product?.productName || "Product"}
                    </p>
                    <Badge dot color={badgeColor(inquiry.status)}>{inquiry.status}</Badge>
                  </div>
                  <p className="mt-1 text-xs text-muted">
                    Sent to{" "}
                    <span className="font-semibold text-body-strong">
                      {inquiry.supplier?.companyName || "Supplier"}
                    </span>{" "}
                    {timeAgo(inquiry.createdAt)} ·{" "}
                    <span className="font-semibold text-price">
                      {formatCurrency(inquiry.product?.price)}
                    </span>
                  </p>
                </div>
                <Link
                  to={`/products/${inquiry.product?._id}`}
                  className="text-xs font-bold text-primary hover:underline"
                >
                  View product
                </Link>
              </div>

              <div className="mt-4 rounded-2xl bg-canvas p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-muted">Your message</p>
                <p className="mt-2 text-sm leading-relaxed text-body-strong">{inquiry.message}</p>
              </div>

              {inquiry.reply ? (
                <div className="mt-3 rounded-2xl border border-success-soft bg-success-faint p-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-success-hover">
                    Supplier's reply
                  </p>
                  <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-body-strong">
                    {inquiry.reply}
                  </p>
                </div>
              ) : inquiry.status === "Pending" ? (
                <p className="mt-3 flex items-center gap-2 rounded-2xl border border-dashed border-edge-strong p-4 text-xs text-muted">
                  <span className="dot-pulse inline-block h-2 w-2 rounded-full bg-warning" />
                  Waiting for the supplier to respond — usually within 24 hours.
                </p>
              ) : null}
            </div>
          ))}
        </div>
      )}
    </>
  );
};

export default BuyerInquiriesPage;

