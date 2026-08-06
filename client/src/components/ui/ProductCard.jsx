import { useState } from "react";
import { Link } from "react-router-dom";
import { BadgeCheck, ShoppingCart } from "lucide-react";
import ProductImage from "./ProductImage";
import Badge from "./Badge";
import BuyNowModal from "./BuyNowModal";
import { formatCurrency } from "../../utils/format";

const ProductCard = ({ product, compact = false }) => {
  const [buyOpen, setBuyOpen] = useState(false);
  const image = product?.images?.[0]?.url;
  const categoryName =
    typeof product?.category === "object" && product.category?.name
      ? product.category.name
      : null;
  const supplierName =
    typeof product?.supplier === "object"
      ? product.supplier?.companyName || product.supplier?.name
      : null;
  const isVerified =
    typeof product?.supplier === "object" ? product.supplier?.isVerified : false;

  if (compact) {
    return (
      <Link
        to={`/products/${product._id}`}
        className="group flex items-center gap-3 rounded-xl p-2.5 transition-all hover:bg-canvas"
      >
        <div className="h-14 w-14 flex-shrink-0 overflow-hidden rounded-lg border border-edge bg-surface-alt">
          <ProductImage src={image} alt={product.productName} className="h-full w-full object-cover" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold text-body-strong group-hover:text-primary">
            {product.productName}
          </p>
          <p className="text-sm font-bold text-price">{formatCurrency(product.price)}</p>
        </div>
        <ChevronRight size={15} className="flex-shrink-0 text-muted group-hover:text-primary" />
      </Link>
    );
  }

  return (
    <>
      <Link
        to={`/products/${product._id}`}
        className="card card-hover group block overflow-hidden bg-surface"
      >
      <div className="relative border-b border-line">
        <ProductImage
          src={image}
          alt={product.productName}
          className="aspect-[4/3] w-full bg-surface-alt object-cover transition-transform duration-300 group-hover:scale-[1.02]"
        />
        {supplierName && (
          <div className="absolute left-3 top-3 flex items-center gap-1 rounded-full bg-canvas/95 px-2 py-1">
            <span className="text-[11px] font-semibold text-body">{supplierName}</span>
            {isVerified && <BadgeCheck size={13} className="text-verified" />}
          </div>
        )}
        {product.status === false && (
          <div className="absolute inset-0 flex items-center justify-center bg-canvas/60">
            <Badge variant="warning">Currently Unavailable</Badge>
          </div>
        )}
      </div>

      <div className="p-4">
        <div className="mb-1 flex items-center justify-between gap-2">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-muted">
            {categoryName || "Product"}
          </p>
          {product.brand && (
            <p className="truncate text-[11px] font-medium text-muted">{product.brand}</p>
          )}
        </div>

        <h3 className="line-clamp-2 min-h-10 text-sm font-bold leading-snug text-heading transition-colors group-hover:text-primary">
          {product.productName}
        </h3>

        <div className="mt-3 flex flex-wrap items-end justify-between gap-2">
          <div className="min-w-0">
            <div className="flex items-baseline gap-1.5">
              <span className="text-base font-extrabold tracking-tight text-price sm:text-lg">
                {formatCurrency(product.price)}
              </span>
            </div>
            <p className="mt-0.5 text-[11px] text-muted">
              MOQ {product.moq} / {product.unit}
            </p>
          </div>
          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setBuyOpen(true);
            }}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-primary px-3 text-xs font-bold text-surface shadow-card-sm transition-colors hover:bg-primary-hover"
          >
            <ShoppingCart size={13} /> Buy Now
          </button>
        </div>
      </div>
      </Link>
      <BuyNowModal product={product} open={buyOpen} onClose={() => setBuyOpen(false)} />
    </>
  );
};

export const ProductCardSkeleton = () => (
  <div className="overflow-hidden rounded-2xl border border-line bg-surface">
    <div className="skeleton aspect-[4/3] w-full" />
    <div className="space-y-2.5 p-4">
      <div className="skeleton h-3 w-1/3 rounded" />
      <div className="skeleton h-4 w-full rounded" />
      <div className="skeleton h-4 w-2/3 rounded" />
      <div className="flex items-center justify-between pt-1">
        <div className="skeleton h-5 w-16 rounded" />
        <div className="skeleton h-3 w-10 rounded" />
      </div>
    </div>
  </div>
);

export const ProductCardGridSkeleton = ({ count = 8 }) => {
  const list = Array.from({ length: count }, (_, i) => i);
  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
      {list.map((i) => (
        <ProductCardSkeleton key={i} />
      ))}
    </div>
  );
};

export default ProductCard;