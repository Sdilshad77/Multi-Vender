import { Link } from "react-router-dom";
import { BadgeCheck, Clock3, RotateCcw, ShieldCheck } from "lucide-react";

const features = [
  { icon: BadgeCheck, title: "Verified Suppliers", text: "GST-verified businesses" },
  { icon: ShieldCheck, title: "Secure Inquiries", text: "Direct & transparent" },
  { icon: RotateCcw, title: "Easy Returns", text: "Hassle-free process" },
  { icon: Clock3, title: "Quick Response", text: "Avg. 24 hour replies" },
];

const TrustStrip = () => (
  <section className="bg-surface">
    <div className="page-wrap grid grid-cols-1 gap-4 py-6 sm:grid-cols-2 lg:grid-cols-4">
      {features.map((f) => (
        <div key={f.title} className="flex items-center gap-3">
          <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-primary-faint">
            <f.icon size={18} className="text-primary" />
          </span>
          <div>
            <p className="text-sm font-bold text-heading">{f.title}</p>
            <p className="mt-0.5 text-[11px] text-muted">{f.text}</p>
          </div>
        </div>
      ))}
    </div>
  </section>
);

export default TrustStrip;