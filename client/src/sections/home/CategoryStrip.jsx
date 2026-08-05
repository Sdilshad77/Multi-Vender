import { Link, useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const chipColors = [
  "from-primary to-primary-hover",
  "from-price to-price-hover",
  "from-warning to-warning-hover",
  "from-danger to-danger-hover",
  "from-primary-hover to-primary-active",
  "from-success to-success-hover",
];

const CategoryStrip = ({ categories, status }) => {
  const navigate = useNavigate();

  return (
    <section className="border-b border-edge bg-surface">
      <div className="page-wrap py-4">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-sm font-black tracking-tight text-heading">
            Shop by category
          </h2>
          <Link
            to="/products"
            className="inline-flex items-center gap-1 text-xs font-bold text-primary hover:text-primary-hover"
          >
            View all <ArrowRight size={13} />
          </Link>
        </div>

        {status === "loading" ? (
          <div className="flex gap-3 overflow-hidden">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="skeleton h-20 w-32 flex-shrink-0 rounded-2xl" />
            ))}
          </div>
        ) : (
          <div className="scrollbar-none -mx-4 flex gap-3 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0">
            {categories.map((c, i) => (
              <button
                key={c._id}
                onClick={() => navigate(`/products?category=${c._id}`)}
                className={`group flex w-32 flex-shrink-0 flex-col items-center gap-2 rounded-2xl bg-gradient-to-br ${chipColors[i % chipColors.length]} p-4 text-center shadow-card-sm transition-all hover:-translate-y-0.5 hover:shadow-card-lg`}
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-surface/20 text-sm font-black text-surface">
                  {(c.name || "?").charAt(0).toUpperCase()}
                </span>
                <span className="line-clamp-1 text-xs font-bold text-surface">{c.name}</span>
              </button>
            ))}
            <button
              onClick={() => navigate("/products")}
              className="flex w-28 flex-shrink-0 flex-col items-center justify-center gap-1.5 rounded-2xl border-2 border-dashed border-edge-strong text-xs font-bold text-body-mid transition-colors hover:border-primary hover:text-primary"
            >
              <ArrowRight size={16} />
              All products
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default CategoryStrip;