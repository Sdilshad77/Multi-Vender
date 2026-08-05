import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { BadgeCheck, Search, ShieldCheck, Store, Users } from "lucide-react";

const Hero = ({ categories = [] }) => {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) navigate(`/products?search=${encodeURIComponent(query.trim())}`);
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary via-primary-hover to-price">
      <div className="absolute inset-0 opacity-10 [background-image:radial-gradient(circle_at_30%_20%,white_0,transparent_45%),radial-gradient(circle_at_80%_80%,white_0,transparent_40%)]" />
      <div className="page-wrap relative py-10 sm:py-14">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-surface/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-surface">
              <BadgeCheck size={12} /> India's trusted B2B marketplace
            </span>
            <h1 className="mt-4 text-3xl font-black leading-tight tracking-tight text-surface sm:text-5xl">
              Wholesale deals, <span className="text-warning-soft">verified suppliers</span>
            </h1>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-surface/85 sm:text-base">
              Source products from GST-verified suppliers with transparent
              pricing — no middlemen, no hidden fees.
            </p>

            <form
              onSubmit={handleSearch}
              className="mt-6 flex h-14 items-center gap-2 rounded-2xl bg-surface p-1.5 shadow-pop-lg sm:max-w-lg"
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
                className="flex h-10 items-center justify-center gap-1.5 rounded-xl bg-primary px-4 text-sm font-bold text-surface transition-colors hover:bg-primary-hover sm:px-5"
              >
                <Search size={15} className="sm:hidden" />
                <span className="hidden sm:inline">Search</span>
              </button>
            </form>
          </div>

          <div className="hidden shrink-0 grid-cols-2 gap-3 lg:grid">
            {[
              { icon: ShieldCheck, value: "GST-verified", label: "suppliers only" },
              { icon: Store, value: "80+", label: "partner suppliers" },
              { icon: Users, value: "24h", label: "avg. reply time" },
              { icon: BadgeCheck, value: "₹2Cr+", label: "inquiries placed" },
            ].map((s) => (
              <div key={s.label} className="rounded-2xl bg-surface/10 p-4 backdrop-blur-sm">
                <s.icon size={18} className="text-warning-soft" />
                <p className="mt-2 text-lg font-black text-surface">{s.value}</p>
                <p className="text-[11px] font-medium text-surface/75">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;