import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";
import { SlidersHorizontal, X } from "lucide-react";
import { fetchProducts } from "../features/products/productsSlice";
import { fetchCategories } from "../features/categories/categoriesSlice";
import ProductCard, { ProductCardGridSkeleton } from "../components/ui/ProductCard";
import SearchInput from "../components/ui/SearchInput";
import Select from "../components/ui/Select";
import Pagination from "../components/ui/Pagination";
import EmptyState from "../components/ui/EmptyState";
import ErrorState from "../components/ui/ErrorState";

const MAX_AUTO_RETRIES = 2;

const sortOptions = [
  { value: "", label: "Newest first" },
  { value: "price_asc", label: "Price: Low to High" },
  { value: "price_desc", label: "Price: High to Low" },
];

const ProductsPage = () => {
  const dispatch = useDispatch();
  const [searchParams, setSearchParams] = useSearchParams();

  const search = searchParams.get("search") || "";
  const category = searchParams.get("category") || "";
  const page = Number(searchParams.get("page")) || 1;
  const sort = searchParams.get("sort") || "";

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const retriesRef = useRef({ products: 0, categories: 0 });

  const { products, totalPages, currentPage, totalProducts, status, error } = useSelector(
    (state) => state.products,
  );
  const categoriesStatus = useSelector((state) => state.categories.status);
  const categories = useSelector((state) => state.categories.categories);

  useEffect(() => {
    if (categoriesStatus === "idle") dispatch(fetchCategories());
  }, [dispatch, categoriesStatus]);

  useEffect(() => {
    dispatch(fetchProducts({ page, limit: 12, search, category, sort }));
  }, [dispatch, page, search, category, sort]);

  useEffect(() => {
    const retries = retriesRef.current;
    const timers = [];

    if (categoriesStatus === "succeeded") retries.categories = 0;
    if (categoriesStatus === "failed" && retries.categories < MAX_AUTO_RETRIES) {
      retries.categories += 1;
      timers.push(setTimeout(() => dispatch(fetchCategories()), 3000));
    }

    if (status === "succeeded") retries.products = 0;
    if (status === "failed" && retries.products < MAX_AUTO_RETRIES) {
      retries.products += 1;
      timers.push(
        setTimeout(
          () => dispatch(fetchProducts({ page, limit: 12, search, category, sort })),
          3000,
        ),
      );
    }

    return () => timers.forEach((t) => clearTimeout(t));
  }, [dispatch, status, categoriesStatus, page, search, category, sort]);

  const updateParams = (updates) => {
    const next = new URLSearchParams(searchParams);
    Object.entries(updates).forEach(([key, value]) => {
      if (value) next.set(key, value);
      else next.delete(key);
    });
    next.delete("page");
    setSearchParams(next);
  };

  const FilterPanel = () => (
    <div className="space-y-6">
      <div>
        <h4 className="mb-3 text-xs font-bold uppercase tracking-wider text-heading">
          Categories
        </h4>
        <div className="space-y-1.5">
          <button
            onClick={() => updateParams({ category: "" })}
            className={`block w-full rounded-lg px-3 py-2 text-left text-sm font-semibold transition-colors ${
              !category ? "bg-primary-faint text-primary-hover" : "text-body-strong hover:bg-canvas"
            }`}
          >
            All categories
          </button>
          {categories.map((c) => (
            <button
              key={c._id}
              onClick={() => updateParams({ category: c._id })}
              className={`block w-full truncate rounded-lg px-3 py-2 text-left text-sm font-semibold transition-colors ${
                category === c._id
                  ? "bg-primary-faint text-primary-hover"
                  : "text-body-strong hover:bg-canvas"
              }`}
            >
              {c.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  const SortBar = () => (
    <div className="flex flex-wrap items-center gap-3">
      <p className="text-sm text-muted">
        {totalProducts} product{totalProducts === 1 ? "" : "s"} found
      </p>
      <div className="ml-auto">
        <Select
          value={sort}
          onChange={(e) => updateParams({ sort: e.target.value })}
          options={sortOptions}
          className="h-10 min-w-44"
        />
      </div>
    </div>
  );

  return (
    <div className="page-wrap py-8">
      <div className="mb-6">
        <span className="eyebrow">Marketplace</span>
        <h1 className="section-title mt-3">
          {search ? `Results for "${search}"` : "Browse products"}
        </h1>
        <p className="section-subtitle mx-0 mt-2">
          Compare transparent wholesale pricing across verified suppliers.
        </p>
      </div>

      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center">
        <SearchInput
          value={search}
          onChange={(v) => {
            if (v === "") updateParams({ search: "" });
          }}
          onSubmit={(v) => updateParams({ search: v })}
          placeholder="Search products, brands..."
          className="md:max-w-sm"
        />
        <div className="md:hidden">
          <button
            onClick={() => setSidebarOpen(true)}
            className="flex h-10 items-center gap-2 rounded-xl border border-edge-strong bg-surface px-4 text-sm font-bold text-body-strong"
          >
            <SlidersHorizontal size={15} /> Filters
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[240px_1fr]">
        <aside className="hidden lg:block">
          <div className="card card-pad sticky top-24">
            <FilterPanel />
          </div>
        </aside>

        <div>
          <SortBar />

          <div className="mt-5">
            {status === "loading" && <ProductCardGridSkeleton count={12} />}
            {status === "failed" && (
              <ErrorState message={error} onRetry={() => dispatch(fetchProducts({ page, limit: 12, search, category, sort }))} />
            )}
            {status === "succeeded" && products.length === 0 && (
              <EmptyState
                title="No products match your filters"
                message="Try clearing the search or choosing a different category."
                action={
                  <button
                    onClick={() => setSearchParams({})}
                    className="inline-flex h-10 items-center rounded-xl bg-primary px-5 text-sm font-bold text-surface transition-colors hover:bg-primary-hover"
                  >
                    Clear filters
                  </button>
                }
              />
            )}
            {status === "succeeded" && products.length > 0 && (
              <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-4">
                {products.map((p) => (
                  <ProductCard key={p._id} product={p} />
                ))}
              </div>
            )}
          </div>

          {totalPages > 1 && (
            <Pagination
              page={currentPage || page}
              totalPages={totalPages}
              onChange={(p) => updateParams({ page: p })}
            />
          )}
        </div>
      </div>

      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-sidebar/50" onClick={() => setSidebarOpen(false)} />
          <div className="absolute inset-y-0 left-0 w-72 max-w-[85vw] overflow-y-auto bg-surface p-5 shadow-pop-lg">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-sm font-bold text-heading">Filters</h3>
              <button
                onClick={() => setSidebarOpen(false)}
                className="flex h-8 w-8 items-center justify-center rounded-lg text-muted hover:bg-canvas"
                aria-label="Close filters"
              >
                <X size={15} />
              </button>
            </div>
            <FilterPanel />
            <button
              onClick={() => setSidebarOpen(false)}
              className="mt-6 w-full rounded-xl bg-primary py-3 text-sm font-bold text-surface"
            >
              Show results
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductsPage;