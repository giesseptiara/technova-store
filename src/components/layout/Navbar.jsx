import { Link } from "react-router-dom";
import { useAuthStore } from "../../store/authStore";
import { authService } from "../../services/authService";

export default function Navbar() {
  const { user, profile } =
    useAuthStore();

  const handleLogout =
    async () => {
      await authService.logout();
      window.location.href = "/";
    };

  return (
    <header className="bg-white border-b sticky top-0 z-50">

      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">

        <Link
          to="/"
          className="text-3xl font-bold text-blue-600"
        >
          TechNova
        </Link>

        <nav className="hidden md:flex gap-8 font-medium">

          <Link to="/">
            Home
          </Link>

          <Link to="/products">
            Products
          </Link>

        </nav>

        <div className="flex items-center gap-3">

          {!user ? (
            <>
              <Link
                to="/login"
                className="
                px-5
                py-2
                border
                rounded-xl
                "
              >
                Login
              </Link>

              <Link
                to="/register"
                className="
                px-5
                py-2
                bg-blue-600
                text-white
                rounded-xl
                "
              >
                Register
              </Link>
            </>
          ) : (
            <>
              <Link
                to="/cart"
                className="
                px-4
                py-2
                border
                rounded-xl
                "
              >
                Cart
              </Link>

              {profile?.role ===
                "admin" && (
                <Link
                  to="/admin"
                  className="
                  px-4
                  py-2
                  bg-slate-900
                  text-white
                  rounded-xl
                  "
                >
                  Dashboard
                </Link>
              )}

              <button
                onClick={handleLogout}
                className="
                px-4
                py-2
                bg-red-500
                text-white
                rounded-xl
                "
              >
                Logout
              </button>
            </>
          )}

        </div>

      </div>

    </header>
  );
}