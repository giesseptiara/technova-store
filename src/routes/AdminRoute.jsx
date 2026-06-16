import { Navigate } from "react-router-dom";
import { useAuthStore } from "../store/authStore";


export default function AdminRoute({
  children,
}) {
  const {
    user,
    profile,
    loading,
  } = useAuthStore();

  if (loading)
    return (
      <div>
        Loading...
      </div>
    );

  if (!user)
    return (
      <Navigate
        to="/login"
      />
    );

  if (
    profile?.role !==
    "admin"
  ) {
    return (
      <Navigate to="/" />
    );
  }

  return children;
}