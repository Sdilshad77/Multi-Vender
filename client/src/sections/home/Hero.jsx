import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowRight,
  BadgeCheck,
  Clock3,
  Search,
  ShieldCheck,
  ShoppingCart,
  Store,
  Users,
  Zap,
} from "lucide-react";
import ProductImage from "../../components/ui/ProductImage";
import BuyNowModal from "../../components/ui/BuyNowModal";
import { formatCurrency } from "../../utils/format";

const HeroCard = ({ product }) => {
  const navigate = useNavigate();
  const [buyOpen, setBuyOpen] = useState(false);

  return (
    <>
      <div className="flex items-center gap-3 rounded-2xl bg-surface p-3 shadow-pop-lg">
        <div className="h-14 w-14 flex-shrink-0 overflow-hidden rounded-xl border border-edge bg-surface-alt">
          <ProductImage
            src={product.images?.[0]?.url}
            alt={product.productName}
            className="h-full w-full object-cover"
          />
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-xs font-bold text-heading">{product.productName}</p>
          <p className="mt-0.5 text-sm font-black text-price">
            {formatCurrency(product.price)} <span className="text-[10px] font-semibold text-muted">/ {product.unit}</span>
          </p>
        </div>
        <button
          onClick={() => setBuyOpen(true)}
          className="inline-flex h-9 flex-shrink-0 items-center gap-1 rounded-lg bg-primary px-3 text-xs font-bold text-surface shadow-card-sm transition-colors hover:bg-primary-hover"
        >
          <ShoppingCart size={13} /> Buy
        </button>
      </div>
      <BuyNowModal product={product} open={buyOpen} onClose={() => setBuyOpen(false)} />
    </>
  );
};

const Hero = ({ categories = [], products = [] }) => {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");

  const featured = products.slice(0, 3);

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) navigate(`/products?search=${encodeURIComponent(query.trim())}`);
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#0b1220] via-[#14275e] to-[#1d4ed8]">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-24 -top-24 h-80 w-80 rounded-full bg-primary/30 blur-3xl" />
        <div className="absolute right-0 top-1/3 h-96 w-96 rounded-full bg-price/25 blur-3xl" />
        <div className="absolute bottom-0 left-1/4 h-72 w-72 rounded-full bg-warning/20 blur-3xl" />
        <div className="absolute inset-0 opacity-[0.06] [background-image:linear-gradient(white_1px,transparent_1px),linear-gradient(90deg,white_1px,transparent_1px)] [background-size:48px_48px]" />
      </div>

      <div className="page-wrap relative py-12 sm:py-16 lg:py-20">
        <div className="flex items-center justify-between gap-12">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-surface/10 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-surface backdrop-blur-sm">
              <Zap size={12} className="text-warning-soft" /> India's trusted B2B marketplace
            </span>

            <h1 className="mt-5 text-4xl font-black leading-[1.08] tracking-tight text-surface sm:text-5xl lg:text-6xl">
              Source wholesale,
              <br />
              <span className="bg-gradient-to-r from-warning-soft to-price-soft bg-clip-text text-transparent">
                pay the right price.
              </span>
            </h1>

            <p className="mt-4 max-w-md text-sm leading-relaxed text-surface/80 sm:text-base">
              Buy direct from GST-verified suppliers with transparent pricing —
              no middlemen, no hidden fees. Deals that make buying a no-brainer.
            </p>

            <form
              onSubmit={handleSearch}
              className="mt-7 flex h-14 items-center gap-2 rounded-2xl bg-surface p-1.5 shadow-[0_20px_60px_rgb(0_0_0/0.35)] sm:max-w-lg"
            >
              <Search size={18} className="ml-3 flex-shrink-0 text-muted" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search products, brands..."
                className="h-10 min-w-0 flex-1 bg-transparent text-sm text-heading outline-none placeholder:text-muted"
              />
              <button
                type="submit"
                className="flex h-10 items-center justify-center gap-1.5 rounded-xl bg-primary px-4 text-sm font-bold text-surface transition-colors hover:bg-primary-hover sm:px-6"
              >
                <Search size={15} className="sm:hidden" />
                <span className="hidden sm:inline">Search</span>
              </button>
            </form>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                onClick={() => navigate("/products")}
                className="group inline-flex h-12 items-center gap-2 rounded-xl bg-warning px-6 text-sm font-black text-sidebar shadow-pop transition-all hover:-translate-y-0.5 hover:bg-warning-hover"
              >
                <ShoppingCart size={16} />
                Shop Now
                <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
              </button>
              <button
                onClick={() => navigate("/register")}
                className="inline-flex h-12 items-center gap-2 rounded-xl border border-surface/25 bg-surface/10 px-6 text-sm font-bold text-surface backdrop-blur-sm transition-colors hover:bg-surface/20"
              >
                <Store size={16} /> Become a Supplier
              </button>
            </div>

            <div className="mt-8 grid max-w-md grid-cols-3 divide-x divide-surface/15 rounded-2xl border border-surface/15 bg-surface/5 backdrop-blur-sm">
              {[
                { icon: ShieldCheck, value: "GST-verified", label: "suppliers" },
                { icon: Store, value: "80+", label: "partner sellers" },
                { icon: Clock3, value: "24h", label: "avg. reply" },
              ].map((s) => (
                <div key={s.label} className="flex flex-col items-center px-3 py-3 text-center">
                  <s.icon size={16} className="text-warning-soft" />
                  <p className="mt-1.5 text-sm font-black text-surface">{s.value}</p>
                  <p className="text-[10px] font-medium text-surface/70">{s.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative hidden shrink-0 lg:block lg:w-[400px]">
            <div className="absolute -inset-8 rounded-[2.5rem] bg-surface/5 [mask-image:radial-gradient(ellipse_at_center,black_55%,transparent_75%)]" />
            <div className="relative space-y-3.5">
              {featured.map((p, i) => (
                <div
                  key={p._id}
                  className={`transition-transform duration-300 hover:scale-[1.02] ${
                    i === 1 ? "translate-x-6" : i === 2 ? "translate-x-12" : ""
                  }`}
                >
                  <HeroCard product={p} />
                </div>
              ))}
              <div className="ml-auto w-fit rounded-2xl border border-warning/40 bg-sidebar/80 px-5 py-3.5 backdrop-blur-sm">
                <p className="text-[10px] font-bold uppercase tracking-widest text-warning-soft">
                  Why buy here
                </p>
                <p className="mt-1 text-sm font-black text-surface">
                  MOQ from just <span className="text-warning-soft">2 units</span>
                </p>
                <p className="mt-0.5 text-[11px] text-surface/70">
                  Wholesale pricing you can actually compare.
                </p>
              </div>
            </div>
          </div>
        </div>

        {featured.length > 0 && (
          <div className="mt-8 -mx-4 flex snap-x gap-3 overflow-x-auto px-4 pb-1 scrollbar-none sm:mx-0 sm:px-0 lg:hidden">
            {featured.map((p) => (
              <div key={p._id} className="w-72 flex-shrink-0 snap-start">
                <HeroCard product={p} />
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Hero;