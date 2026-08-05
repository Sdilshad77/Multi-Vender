import { Link } from "react-router-dom";
import { ArrowRight, Flame } from "lucide-react";
import ProductCard, { ProductCardGridSkeleton } from "../../components/ui/ProductCard";
import EmptyState from "../../components/ui/EmptyState";

const TrendingProducts = ({ products, status }) => {
  const list = products.slice(0, 8);

  return (
    <section className="page-wrap py-10">
      <div className="mb-6 flex items-end justify-between">
        <div>
          <span className="eyebrow">
            <Flame size={12} /> Top picks this week
          </span>
          <h2 className="section-title mt-2">Fresh from the market</h2>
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
        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
          {list.map((p) => (
            <ProductCard key={p._id} product={p} />
          ))}
        </div>
      )}
    </section>
  );
};

export default TrendingProducts;