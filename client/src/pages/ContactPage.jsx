import { Mail, Phone, MapPin, Clock } from "lucide-react";

const ContactPage = () => (
  <div className="page-wrap py-14 sm:py-20">
    <span className="eyebrow">Contact</span>
    <h1 className="mt-3 max-w-2xl text-3xl font-black tracking-tight text-heading sm:text-4xl">
      Talk to the TradeHub team
    </h1>
    <p className="mt-3 max-w-2xl text-sm leading-relaxed text-body">
      Whether you are a buyer sourcing products or a supplier looking to list
      your catalogue, we are here to help.
    </p>

    <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
      <div className="card card-pad">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-faint">
          <Mail size={18} className="text-primary" />
        </div>
        <h2 className="panel-title mt-4">Email</h2>
        <p className="mt-1 text-sm text-body">hello@tradehub.in</p>
      </div>
      <div className="card card-pad">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-faint">
          <Phone size={18} className="text-primary" />
        </div>
        <h2 className="panel-title mt-4">Phone</h2>
        <p className="mt-1 text-sm text-body">+91 98765 43210</p>
      </div>
      <div className="card card-pad">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-faint">
          <Clock size={18} className="text-primary" />
        </div>
        <h2 className="panel-title mt-4">Hours</h2>
        <p className="mt-1 text-sm text-body">Mon – Sat, 9am – 7pm IST</p>
      </div>
      <div className="card card-pad">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-faint">
          <MapPin size={18} className="text-primary" />
        </div>
        <h2 className="panel-title mt-4">Office</h2>
        <p className="mt-1 text-sm text-body">TradeHub Marketplace Pvt. Ltd., India</p>
      </div>
    </div>

    <div className="mt-10 rounded-2xl border border-line bg-canvas p-5">
      <p className="text-sm leading-relaxed text-body">
        Have a question on your existing dashboard, an inquiry, or supplier
        approval? Write to{" "}
        <span className="font-bold text-primary-hover">support@tradehub.in</span>{" "}
        and include the email on your account so we can find it quickly.
      </p>
    </div>
  </div>
);

export default ContactPage;