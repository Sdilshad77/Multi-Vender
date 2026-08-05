import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Mail } from "lucide-react";
import { login, clearError } from "../../features/auth/authSlice";
import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";

const LoginPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { status, error, isAuthenticated, user } = useSelector((state) => state.auth);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});

  useEffect(() => () => dispatch(clearError()), [dispatch]);

  useEffect(() => {
    if (isAuthenticated) {
      navigate(
        user?.role === "admin" ? "/admin" : user?.role === "supplier" ? "/supplier" : "/buyer",
        { replace: true },
      );
    }
  }, [isAuthenticated, user, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errors = {};
    if (!email.trim()) errors.email = "Email is required";
    if (!password) errors.password = "Password is required";
    setFieldErrors(errors);
    if (Object.keys(errors).length) return;

    const result = await dispatch(login({ email: email.trim(), password }));
    if (login.fulfilled.match(result)) {
      // redirected by useEffect
    }
  };

  return (
    <div>
      <span className="eyebrow">Welcome back</span>
      <h1 className="mt-3 text-3xl font-black tracking-tight text-heading">Sign in to TradeHub</h1>
      <p className="mt-2 text-sm text-body">
        Access your dashboard, inquiries and supplier network.
      </p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-4">
        <Input
          label="Email address"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={fieldErrors.email}
          placeholder="you@company.com"
        />
        <Input
          label="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={fieldErrors.password}
          placeholder="Enter your password"
        />

        {error && (
          <p className="rounded-xl bg-danger-faint px-4 py-3 text-sm font-semibold text-danger">
            {error}
          </p>
        )}

        <Button
          type="submit"
          size="lg"
          className="w-full"
          loading={status === "loading"}
        >
          Sign In
        </Button>
      </form>

      <div className="mt-6 rounded-2xl border border-line bg-canvas p-4 text-center">
        <p className="text-sm text-body">
          New to TradeHub?{" "}
          <Link to="/register" className="font-bold text-primary hover:underline">
            Create an account
          </Link>
        </p>
      </div>

      <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-line p-4">
        <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-primary-faint">
          <Mail size={14} className="text-primary" />
        </div>
        <div>
          <p className="text-xs font-bold text-body-strong">Supplier demo access</p>
          <p className="mt-0.5 text-[11px] leading-relaxed text-muted">
            New supplier accounts need admin approval before first login.
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;


