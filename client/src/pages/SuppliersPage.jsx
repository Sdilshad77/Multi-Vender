import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Store } from "lucide-react";
import { fetchSuppliers } from "../features/suppliers/suppliersSlice";
import SupplierCard, { SupplierCardGridSkeleton } from "../components/ui/SupplierCard";
import SearchInput from "../components/ui/SearchInput";
import EmptyState from "../components/ui/EmptyState";
import ErrorState from "../components/ui/ErrorState";

const SuppliersPage = () => {
  const dispatch = useDispatch();
  const [query, setQuery] = useState("");

  const { suppliers, status, error } = useSelector((state) => state.suppliers);

  useEffect(() => {
    if (status === "idle") dispatch(fetchSuppliers());
  }, [dispatch, status]);

  const filtered = suppliers.filter((s) =>
    [s.companyName, s.address, s.description, s.gstNumber]
      .filter(Boolean)
      .some((field) => field.toLowerCase().includes(query.trim().toLowerCase())),
  );

  return (
    <div className="page-wrap py-8">
      <div className="mb-6">
        <span className="eyebrow">
          <Store size={12} /> Verified partner network
        </span>
        <h1 className="section-title mt-3">Find suppliers</h1>
        <p className="section-subtitle mx-0 mt-2">
          Connect directly with GST-verified manufacturers, distributors and wholesalers.
        </p>
      </div>

      <div className="mb-8 max-w-md">
        <SearchInput
          value={query}
          onChange={setQuery}
          onSubmit={() => {}}
          placeholder="Search by company, city, or industry..."
        />
      </div>

      {status === "loading" && <SupplierCardGridSkeleton count={8} />}
      {status === "failed" && (
        <ErrorState message={error} onRetry={() => dispatch(fetchSuppliers())} />
      )}
      {status === "succeeded" && filtered.length === 0 && (
        <EmptyState
          icon={Store}
          title={query ? `No suppliers match "${query}"` : "No suppliers yet"}
          message={
            query
              ? "Try a different search term."
              : "Verified suppliers will appear here once they join."
          }
          action={
            !query && (
              <a
                href="/register"
                className="inline-flex h-10 items-center rounded-xl bg-primary px-5 text-sm font-bold text-surface transition-colors hover:bg-primary-hover"
              >
                Become a supplier
              </a>
            )
          }
        />
      )}
      {status === "succeeded" && filtered.length > 0 && (
        <>
          <p className="mb-5 text-sm text-muted">
            {filtered.length} verified supplier{filtered.length === 1 ? "" : "s"} found
          </p>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((s) => (
              <SupplierCard key={s._id} supplier={s} />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default SuppliersPage;