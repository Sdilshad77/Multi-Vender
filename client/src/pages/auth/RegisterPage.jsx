import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { register, clearError } from "../../features/auth/authSlice";
import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";
import { Store, UserRound } from "lucide-react";

const roleOptions = [
  { value: "buyer", label: "I'm a buyer", desc: "Browse & inquire about products", icon: UserRound },
  { value: "supplier", label: "I'm a supplier", desc: "List products & receive inquiries", icon: Store },
];

const RegisterPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { status, error, isAuthenticated, user } = useSelector((state) => state.auth);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    role: "buyer",
  });
  const [fieldErrors, setFieldErrors] = useState({});

  useEffect(() => () => dispatch(clearError()), [dispatch]);

  useEffect(() => {
    if (isAuthenticated) {
      if (user?.role === "supplier") {
        navigate("/supplier/profile", { replace: true });
      } else {
        navigate(user?.role === "admin" ? "/admin" : "/buyer", { replace: true });
      }
    }
  }, [isAuthenticated, user, navigate]);

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
    setFieldErrors((errs) => ({ ...errs, [e.target.name]: "" }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errors = {};
    if (form.name.trim().length < 2) errors.name = "Please enter your full name";
    if (!form.email.trim() || !/^\S+@\S+\.\S+$/.test(form.email.trim()))
      errors.email = "Please enter a valid email";
    if (!form.phone.trim() || !/^[+0-9\s-]{10,15}$/.test(form.phone.trim()))
      errors.phone = "Please enter a valid phone number";
    if (form.password.length < 6) errors.password = "Password must be at least 6 characters";
    setFieldErrors(errors);
    if (Object.keys(errors).length) return;

    const result = await dispatch(
      register({
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        password: form.password,
        role: form.role,
      }),
    );
    if (register.rejected.match(result)) {
      // error surfaced from store
    }
  };

  return (
    <div>
      <span className="eyebrow">Join TradeHub</span>
      <h1 className="mt-3 text-3xl font-black tracking-tight text-heading">Create your account</h1>
      <p className="mt-2 text-sm text-body">
        Get started with India's trusted B2B marketplace.
      </p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-4">
        <div className="grid grid-cols-2 gap-3">
          {roleOptions.map((opt) => (
            <button
              type="button"
              key={opt.value}
              onClick={() => {
                setForm((f) => ({ ...f, role: opt.value }));
                setFieldErrors((errs) => ({ ...errs, role: "" }));
              }}
              className={`rounded-2xl border-2 p-4 text-left transition-all ${
                form.role === opt.value
                  ? "border-primary bg-primary-faint shadow-card-sm"
                  : "border-edge hover:border-edge-strong"
              }`}
              aria-pressed={form.role === opt.value}
            >
              <opt.icon
                size={18}
                className={form.role === opt.value ? "text-primary" : "text-muted"}
              />
              <p
                className={`mt-2 text-sm font-bold ${
                  form.role === opt.value ? "text-primary-hover" : "text-body-strong"
                }`}
              >
                {opt.label}
              </p>
              <p className="mt-0.5 text-[11px] leading-snug text-muted">{opt.desc}</p>
            </button>
          ))}
        </div>

        {form.role === "supplier" && (
          <p className="rounded-xl bg-warning-faint px-4 py-3 text-xs leading-relaxed text-warning-hover">
            Supplier accounts require admin approval. You'll be able to create your
            company profile right after signing up.
          </p>
        )}

        <Input
          label="Full name"
          name="name"
          value={form.name}
          onChange={handleChange}
          error={fieldErrors.name}
          placeholder="e.g. Rahul Verma"
        />
        <Input
          label="Email address"
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          error={fieldErrors.email}
          placeholder="you@company.com"
        />
        <Input
          label="Phone number"
          name="phone"
          type="tel"
          value={form.phone}
          onChange={handleChange}
          error={fieldErrors.phone}
          placeholder="+91 98765 43210"
        />
        <Input
          label="Password"
          name="password"
          type="password"
          value={form.password}
          onChange={handleChange}
          error={fieldErrors.password}
          hint="At least 6 characters"
          placeholder="Create a strong password"
        />

        {error && (
          <p className="rounded-xl bg-danger-faint px-4 py-3 text-sm font-medium text-danger">
            {error}
          </p>
        )}

        <Button type="submit" size="lg" className="w-full" loading={status === "loading"}>
          Create account
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-body">
        Already have an account?{" "}
        <Link to="/login" className="font-bold text-primary hover:underline">
          Sign in
        </Link>
      </p>

      <p className="mt-6 text-center text-[11px] leading-relaxed text-muted">
        By creating an account you agree to TradeHub's Terms of Service and Privacy Policy.
      </p>
    </div>
  );
};

export default RegisterPage;


