import { Link } from "react-router-dom";
import Logo from "../ui/Logo";

const Footer = () => {
  return (
    <footer className="mt-auto border-t border-edge bg-sidebar text-sidebar-muted">
      <div className="page-wrap grid grid-cols-1 gap-8 py-12 sm:gap-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo dark />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-sidebar-muted/80">
            TradeHub connects verified suppliers with serious buyers. Wholesale
            sourcing, made simple.
          </p>
        </div>

        <div>
          <h4 className="mb-3 text-xs font-bold uppercase tracking-wider text-surface">
            Marketplace
          </h4>
          <ul className="space-y-2.5 text-sm">
            <li><Link className="transition-colors hover:text-surface" to="/products">Browse Products</Link></li>
            <li><Link className="transition-colors hover:text-surface" to="/suppliers">Find Suppliers</Link></li>
            <li><Link className="transition-colors hover:text-surface" to="/products">New Arrivals</Link></li>
            <li><Link className="transition-colors hover:text-surface" to="/products">Deals for You</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-3 text-xs font-bold uppercase tracking-wider text-surface">
            Company
          </h4>
          <ul className="space-y-2.5 text-sm">
            <li><Link className="transition-colors hover:text-surface" to="/register">Become a Supplier</Link></li>
            <li><Link className="transition-colors hover:text-surface" to="/register">Open a Buyer Account</Link></li>
            <li><Link className="transition-colors hover:text-surface" to="/login">Sign In</Link></li>
<li><Link className="transition-colors hover:text-surface" to="/suppliers">Verified Partners</Link></li>
            <li><Link className="transition-colors hover:text-surface" to="/privacy">Privacy Policy</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-3 text-xs font-bold uppercase tracking-wider text-surface">
            Support
          </h4>
          <ul className="space-y-2.5 text-sm">
            <li><Link className="transition-colors hover:text-surface" to="/contact">Contact Us</Link></li>
            <li>help@tradehub.in</li>
            <li>Mon – Sat, 9am – 7pm IST</li>
            <li className="pt-1 text-xs text-sidebar-muted/60">
              TradeHub Marketplace Pvt. Ltd.
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-sidebar-edge">
        <div className="page-wrap flex flex-col items-center justify-between gap-2 py-5 text-xs text-sidebar-muted/60 sm:flex-row">
          <p>© {new Date().getFullYear()} TradeHub. All rights reserved.</p>
          <p>Built for verified B2B trade.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

