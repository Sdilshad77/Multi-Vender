import { Link } from "react-router-dom";
import { BadgeCheck, MapPin, Package, Shield } from "lucide-react";
import Avatar from "./Avatar";
import Badge from "./Badge";

const SupplierCard = ({ supplier }) => {
  const id = supplier._id;
  const logo = supplier?.logo?.url;
  const name = supplier.companyName;
  const verified = supplier?.isVerified === true;

  return (
    <Link
      to={`/suppliers/${id}`}
      className="card card-hover group block p-5"
    >
      <div className="flex items-center gap-3">
        <Avatar src={logo} name={name} size="h-12 w-12" />
        <div className="min-w-0">
          <div className="flex items-center gap-1.5">
            <h3 className="min-w-0 truncate text-sm font-bold text-heading transition-colors group-hover:text-primary">
              {name}
            </h3>
            {verified && <BadgeCheck size={15} className="flex-shrink-0 text-verified" />}
          </div>
          {supplier?.gstNumber && (
            <p className="mt-0.5 text-[11px] font-medium text-muted">
              GSTIN {supplier.gstNumber}
            </p>
          )}
        </div>
        {verified && <Badge variant="success" className="flex-shrink-0">Verified</Badge>}
      </div>

      {supplier?.description && (
        <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-body">
          {supplier.description}
        </p>
      )}

      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-line pt-3 text-[11px] font-medium text-muted">
        {supplier?.address && (
          <span className="flex min-w-0 items-center gap-1">
            <MapPin size={12} className="flex-shrink-0" />
            <span className="min-w-0 truncate">{supplier.address}</span>
          </span>
        )}
        {supplier?.productCount !== undefined && (
          <span className="flex items-center gap-1">
            <Package size={12} />
            {supplier.productCount} product{supplier.productCount === 1 ? "" : "s"}
          </span>
        )}
        {verified && (
          <span className="flex items-center gap-1 text-verified">
            <Shield size={12} />
            Trusted
          </span>
        )}
      </div>
    </Link>
  );
};

export const SupplierCardSkeleton = () => (
  <div className="rounded-2xl border border-line bg-surface p-5">
    <div className="flex items-center gap-3">
      <div className="skeleton h-12 w-12 rounded-full" />
      <div className="flex-1 space-y-2">
        <div className="skeleton h-4 w-2/3 rounded" />
        <div className="skeleton h-3 w-1/3 rounded" />
      </div>
    </div>
    <div className="mt-4 space-y-2">
      <div className="skeleton h-3 w-full rounded" />
      <div className="skeleton h-3 w-4/5 rounded" />
    </div>
    <div className="mt-4 flex gap-3">
      <div className="skeleton h-3 w-20 rounded" />
      <div className="skeleton h-3 w-16 rounded" />
    </div>
  </div>
);

export const SupplierCardGridSkeleton = ({ count = 4 }) => {
  const list = Array.from({ length: count }, (_, i) => i);
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {list.map((i) => (
        <SupplierCardSkeleton key={i} />
      ))}
    </div>
  );
};

export default SupplierCard;