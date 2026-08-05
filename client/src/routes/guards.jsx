import { useEffect } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchProfile } from "../features/auth/authSlice";

export const ProtectedRoute = ({ children, roles }) => {
  const dispatch = useDispatch();
  const location = useLocation();
  const { isAuthenticated, user, status } = useSelector((state) => state.auth);

  useEffect(() => {
    if (isAuthenticated && !user && status === "idle") {
      dispatch(fetchProfile());
    }
  }, [dispatch, isAuthenticated, user, status]);

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (!user) {
    if (status === "loading") {
      return (
        <div className="flex min-h-screen items-center justify-center">
          <div className="flex flex-col items-center gap-3">
            <div className="h-10 w-10 animate-spin rounded-full border-2 border-primary border-t-transparent" />
            <p className="text-xs font-medium text-muted">Loading your workspace...</p>
          </div>
        </div>
      );
    }
    // Profile fetch finished but still no user — treat as unauthenticated
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (roles && !roles.includes(user.role)) {
    return <Navigate to="/403" replace />;
  }

  return children;
};

export const GuestRoute = ({ children }) => {
  const { isAuthenticated } = useSelector((state) => state.auth);
  if (isAuthenticated) return <Navigate to="/" replace />;
  return children;
};