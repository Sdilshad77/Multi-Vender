import { Link } from "react-router-dom";
import { ArrowRight, Percent, Truck } from "lucide-react";

const PromoBanner = () => (
  <section className="page-wrap py-10">
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-primary via-primary-hover to-price p-8 shadow-card-lg sm:p-12">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-surface/10 blur-2xl" />
        <div className="absolute -bottom-20 left-1/4 h-56 w-56 rounded-full bg-warning/20 blur-3xl" />
      </div>

      <div className="relative z-10 flex flex-wrap items-center justify-between gap-6">
        <div className="max-w-lg">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-surface/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-surface">
            <Percent size={12} /> Bulk order, better price
          </span>
          <h2 className="mt-3 text-2xl font-black leading-tight tracking-tight text-surface sm:text-3xl">
            Buying in bulk? You're already saving.
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-surface/80">
            Every product lists its MOQ and per-unit price upfront — compare suppliers,
            send a purchase request, and get a confirmed quote within 24 hours.
          </p>
        </div>
        <div className="flex flex-col gap-3">
          <Link
            to="/products"
            className="group inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-surface px-6 text-sm font-black text-primary shadow-pop transition-all hover:-translate-y-0.5"
          >
            Explore products
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
          </Link>
          <p className="flex items-center justify-center gap-1.5 text-xs font-semibold text-surface/85">
            <Truck size={14} /> Free delivery negotiation with every supplier
          </p>
        </div>
      </div>
    </div>
  </section>
);

export default PromoBanner;