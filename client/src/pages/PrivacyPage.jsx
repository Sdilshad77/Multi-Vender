import { ShieldCheck, Mail, UserRound, Database, Cookie } from "lucide-react";

const sections = [
  {
    icon: UserRound,
    title: "Information we collect",
    body: "We collect only what you choose to provide: your name, email address, phone number, company details and product inquiries. Login credentials are hashed and never stored in plain text.",
  },
  {
    icon: Database,
    title: "How we use your data",
    body: "Your account information is used to operate TradeHub — enable supplier approvals, process product inquiries, and communicate about your account. We do not sell personal data to third parties.",
  },
  {
    icon: Cookie,
    title: "Cookies & local storage",
    body: "Like most web apps, we use browser local storage to keep you signed in and remember your session. This data stays on your device.",
  },
  {
    icon: ShieldCheck,
    title: "Data security",
    body: "Connections to our API are encrypted over HTTPS, and passwords are hashed before storage. Access to your marketplace account is limited to you and, where relevant, the platform administrator.",
  },
];

const PrivacyPage = () => (
  <div className="page-wrap py-14 sm:py-20">
    <span className="eyebrow">Privacy</span>
    <h1 className="mt-3 max-w-2xl text-3xl font-black tracking-tight text-heading sm:text-4xl">
      Privacy Policy
    </h1>
    <p className="mt-3 max-w-2xl text-sm leading-relaxed text-body">
      TradeHub collects the minimum data needed to run a B2B marketplace. This page
      explains what we handle, why, and how it is protected.
    </p>

    <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
      {sections.map((s) => (
        <div key={s.title} className="card card-pad">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-faint">
            <s.icon size={18} className="text-primary" />
          </div>
          <h2 className="panel-title mt-4">{s.title}</h2>
          <p className="mt-2 text-sm leading-relaxed text-body">{s.body}</p>
        </div>
      ))}
    </div>

    <div className="mt-10 rounded-2xl border border-line bg-canvas p-6">
      <p className="text-sm leading-relaxed text-body">
        Questions about this policy or your data? Contact us at{" "}
        <span className="font-bold text-body-strong">help@tradehub.in</span>.
        Our marketplace operates in compliance with applicable Indian data
        protection law.
      </p>
    </div>

    <p className="mt-8 text-xs text-muted">Last updated: August 2026</p>
  </div>
);

export default PrivacyPage;