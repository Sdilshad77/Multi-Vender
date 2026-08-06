import { Link } from "react-router-dom";
import { ArrowRight, Flame, TrendingUp, Zap } from "lucide-react";
import ProductCard, { ProductCardGridSkeleton } from "../../components/ui/ProductCard";
import EmptyState from "../../components/ui/EmptyState";

const TrendingProducts = ({ products, status }) => {
  const list = products.slice(0, 8);

  return (
    <section className="page-wrap py-12">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <span className="eyebrow">
            <TrendingUp size={12} /> Hot this week
          </span>
          <h2 className="section-title mt-2">
            Fresh from the market
            <span className="ml-3 hidden items-center gap-1 rounded-full bg-danger-soft px-2.5 py-1 align-middle text-[10px] font-black uppercase tracking-wider text-danger sm:inline-flex">
              <Zap size={11} /> Live deals
            </span>
          </h2>
        </div>
        <Link
          to="/products"
          className="hidden items-center gap-1.5 text-sm font-bold text-primary transition-colors hover:text-primary-hover sm:inline-flex"
        >
          View all <ArrowRight size={15} />
        </Link>
      </div>

      {status === "loading" ? (
        <ProductCardGridSkeleton count={8} />
      ) : list.length === 0 ? (
        <EmptyState
          title="No products yet"
          message="Products listed by suppliers will appear here."
          action={
            <Link
              to="/suppliers"
              className="inline-flex h-10 items-center rounded-xl bg-primary px-5 text-sm font-bold text-surface transition-colors hover:bg-primary-hover"
            >
              Browse suppliers
            </Link>
          }
        />
      ) : (
        <>
          <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
            {list.map((p) => (
              <ProductCard key={p._id} product={p} />
            ))}
          </div>
          <div className="mt-6 flex items-center justify-between gap-4">
            <p className="flex items-center gap-2 text-xs font-semibold text-muted">
              <Flame size={14} className="text-danger" />
              Prices update as suppliers list new stock.
            </p>
            <Link
              to="/products"
              className="inline-flex h-11 items-center gap-1.5 rounded-xl border border-edge-strong bg-surface px-5 text-sm font-bold text-body-strong transition-colors hover:border-primary hover:text-primary sm:hidden"
            >
              View all <ArrowRight size={15} />
            </Link>
          </div>
        </>
      )}
    </section>
  );
};

export default TrendingProducts;