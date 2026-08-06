import { Link } from "react-router-dom";
import { ArrowRight, ClipboardCheck, MessageSquareText, SearchCheck } from "lucide-react";

const steps = [
  {
    icon: SearchCheck,
    step: "01",
    title: "Browse & compare",
    text: "Search products and compare transparent wholesale pricing and MOQs side by side.",
  },
  {
    icon: MessageSquareText,
    step: "02",
    title: "Request a purchase",
    text: "One click and the supplier gets your exact requirement — quantity and delivery.",
  },
  {
    icon: ClipboardCheck,
    step: "03",
    title: "Get a confirmed quote",
    text: "Receive a firm price and timeline within 24 hours, then buy with confidence.",
  },
];

const HowItWorks = () => (
  <section className="border-y border-line bg-surface">
    <div className="page-wrap py-12">
      <div className="mx-auto max-w-xl text-center">
        <span className="eyebrow">How it works</span>
        <h2 className="section-title mt-3">Buy wholesale in 3 simple steps</h2>
        <p className="section-subtitle mx-0 mt-2">
          From browsing to a confirmed supplier quote — no phone calls, no middlemen.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-3">
        {steps.map((s) => (
          <div
            key={s.step}
            className="card card-hover group relative p-6"
          >
            <div className="flex items-center justify-between">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-faint text-primary transition-colors group-hover:bg-primary group-hover:text-surface">
                <s.icon size={22} />
              </span>
              <span className="text-4xl font-black tracking-tight text-edge-strong transition-colors group-hover:text-primary-soft">
                {s.step}
              </span>
            </div>
            <h3 className="mt-5 text-lg font-black tracking-tight text-heading">{s.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-body">{s.text}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 text-center">
        <Link
          to="/products"
          className="group inline-flex h-12 items-center gap-2 rounded-xl bg-primary px-7 text-sm font-bold text-surface shadow-card-sm transition-colors hover:bg-primary-hover"
        >
          Start shopping
          <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>
    </div>
  </section>
);

export default HowItWorks;