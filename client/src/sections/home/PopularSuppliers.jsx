import { Link } from "react-router-dom";
import { ArrowRight, BadgeCheck, MapPin, Store } from "lucide-react";
import Avatar from "../../components/ui/Avatar";
import { SupplierCardSkeleton } from "../../components/ui/SupplierCard";

const PopularSuppliers = ({ suppliers, status }) => {
  return (
    <section className="border-y border-line bg-surface-alt/60">
      <div className="page-wrap py-10">
        <div className="mb-5 flex items-end justify-between">
          <div>
            <span className="eyebrow">
              <Store size={12} /> Partner network
            </span>
            <h2 className="section-title mt-2 text-xl sm:text-2xl">Verified suppliers</h2>
          </div>
          <Link
            to="/suppliers"
            className="hidden items-center gap-1.5 text-sm font-bold text-primary transition-colors hover:text-primary-hover sm:inline-flex"
          >
            View all <ArrowRight size={15} />
          </Link>
        </div>

        {status === "loading" ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[...Array(4)].map((_, i) => (
              <SupplierCardSkeleton key={i} />
            ))}
          </div>
        ) : suppliers.length === 0 ? (
          <p className="rounded-2xl border border-line bg-surface py-10 text-center text-sm text-muted">
            Verified suppliers will appear here once they join.
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {suppliers.slice(0, 4).map((s) => (
              <Link
                key={s._id}
                to={`/suppliers/${s._id}`}
                className="group flex items-center gap-3 rounded-2xl border border-line bg-surface p-4 shadow-card-sm transition-all hover:-translate-y-0.5 hover:border-primary-soft hover:shadow-card-lg"
              >
                <Avatar
                  src={s.logo?.url}
                  name={s.companyName}
                  size="h-12 w-12"
                />
                <div className="min-w-0">
                  <p className="flex items-center gap-1 truncate text-sm font-bold text-heading group-hover:text-primary">
                    {s.companyName}
                    {s.isVerified === true && (
                      <BadgeCheck size={14} className="flex-shrink-0 text-verified" />
                    )}
                  </p>
                  {s.address && (
                    <p className="mt-0.5 flex items-center gap-1 truncate text-[11px] text-muted">
                      <MapPin size={11} className="flex-shrink-0" /> {s.address}
                    </p>
                  )}
                  {s.isVerified === true && (
                    <p className="mt-0.5 text-[11px] font-bold text-success-hover">Verified seller</p>
                  )}
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default PopularSuppliers;