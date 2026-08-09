import { useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";
import {
  BadgeCheck,
  ChevronRight,
  Globe,
  Mail,
  MapPin,
  Package,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { fetchSupplier } from "../features/suppliers/suppliersSlice";
import { fetchProducts } from "../features/products/productsSlice";
import Avatar from "../components/ui/Avatar";
import Badge from "../components/ui/Badge";
import ProductCard from "../components/ui/ProductCard";
import { ProductCardGridSkeleton } from "../components/ui/ProductCard";
import ErrorState from "../components/ui/ErrorState";
import EmptyState from "../components/ui/EmptyState";

const SupplierDetailsPage = () => {
  const { id } = useParams();
  const dispatch = useDispatch();

  const { supplier, detailStatus, error } = useSelector((state) => state.suppliers);
  const { products, status: productsStatus } = useSelector((state) => state.products);

  useEffect(() => {
    dispatch(fetchSupplier(id));
  }, [dispatch, id]);

  const supplierProducts = useMemo(
    () =>
      products.filter(
        (p) =>
          p.supplier?._id === id ||
          (supplier?.companyName && p.supplier?.companyName === supplier.companyName),
      ),
    [products, id, supplier],
  );

  useEffect(() => {
    if (detailStatus === "succeeded" && supplier) {
      dispatch(fetchProducts({ page: 1, limit: 50 }));
    }
  }, [dispatch, detailStatus, supplier]);

  if (detailStatus === "loading") {
    return (
      <div className="page-wrap py-8">
        <div className="card card-pad">
          <div className="flex items-center gap-4">
            <div className="skeleton h-16 w-16 rounded-full" />
            <div className="flex-1 space-y-2">
              <div className="skeleton h-6 w-1/3 rounded" />
              <div className="skeleton h-4 w-1/4 rounded" />
            </div>
          </div>
        </div>
        <div className="mt-8">
          <ProductCardGridSkeleton count={4} />
        </div>
      </div>
    );
  }

  if (detailStatus === "failed") {
    return (
      <div className="page-wrap py-8">
        <ErrorState message={error} onRetry={() => dispatch(fetchSupplier(id))} />
      </div>
    );
  }

  if (!supplier) return null;

  const verified = supplier.isVerified === true;

  return (
    <div className="page-wrap py-8">
      <nav className="mb-5 flex items-center gap-1.5 text-xs font-medium text-muted">
        <Link to="/" className="hover:text-primary">Home</Link>
        <ChevronRight size={12} />
        <Link to="/suppliers" className="hover:text-primary">Suppliers</Link>
        <ChevronRight size={12} />
        <span>{supplier.companyName}</span>
      </nav>

      <div className="card card-pad flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-5">
          <Avatar
            src={supplier.logo?.url}
            name={supplier.companyName}
            size="h-20 w-20 rounded-2xl"
          />
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-2xl font-black tracking-tight text-heading">
                {supplier.companyName}
              </h1>
              {verified && <BadgeCheck size={18} className="text-verified" />}
              {verified && <Badge color="green" dot>Verified</Badge>}
            </div>
            <p className="mt-1 text-sm text-muted">
              {supplier.user?.name} · Since{" "}
              {supplier.createdAt ? new Date(supplier.createdAt).getFullYear() : "—"}
            </p>
            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-xs text-body">
              {supplier.address && (
                <span className="flex items-center gap-1.5">
                  <MapPin size={13} className="text-primary" /> {supplier.address}
                </span>
              )}
              {supplier.email && (
                <span className="flex items-center gap-1.5">
                  <Mail size={13} className="text-primary" /> {supplier.email}
                </span>
              )}
              {supplier.phone && (
                <span className="flex items-center gap-1.5">
                  <Phone size={13} className="text-primary" /> {supplier.phone}
                </span>
              )}
              {supplier.website && (
                <a
                  href={/^https?:\/\//.test(supplier.website) ? supplier.website : `https://${supplier.website}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-primary hover:underline"
                >
                  <Globe size={13} /> Website
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2 md:items-end">
          {supplier.gstNumber && (
            <div className="rounded-xl bg-canvas px-4 py-2.5 text-right">
              <p className="text-[10px] font-bold uppercase tracking-wider text-muted">GSTIN</p>
              <p className="text-sm font-bold text-heading">{supplier.gstNumber}</p>
            </div>
          )}
          <p className="flex items-center gap-1.5 text-xs font-semibold text-success-hover">
            <ShieldCheck size={14} />
            {verified ? "Identity & GST verified" : "Verification pending"}
          </p>
        </div>
      </div>

      {supplier.description && (
        <div className="card card-pad mt-6">
          <h2 className="panel-title">About this supplier</h2>
          <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-body">
            {supplier.description}
          </p>
        </div>
      )}

      <div className="mt-10">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="section-title text-xl sm:text-2xl">
            Products by {supplier.companyName}
          </h2>
          <span className="flex items-center gap-1.5 text-sm font-semibold text-body">
            <Package size={15} className="text-primary" />
            {supplierProducts.length} listed
          </span>
        </div>

        {productsStatus === "loading" ? (
          <ProductCardGridSkeleton count={4} />
        ) : supplierProducts.length === 0 ? (
          <EmptyState
            icon={Package}
            title="No products listed yet"
            message="This supplier hasn't listed any products. Send an inquiry to ask directly."
          />
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
            {supplierProducts.map((p) => (
              <ProductCard key={p._id} product={p} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default SupplierDetailsPage;