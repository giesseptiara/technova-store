import { Link } from "react-router-dom";

export default function AdminSidebar() {
  return (
    <aside
      className="
      w-64
      bg-slate-900
      text-white
      min-h-screen
      p-5
      "
    >
      <h2
        className="
        text-2xl
        font-bold
        mb-10
        "
      >
        TechNova Admin
      </h2>

      <nav
        className="
        flex
        flex-col
        gap-4
        "
      >
        <Link to="/admin">
          Dashboard
        </Link>

        <Link
          to="/admin/products"
        >
          Products
        </Link>

        <Link
          to="/admin/categories"
        >
          Categories
        </Link>

        <Link
          to="/admin/orders"
        >
          Orders
        </Link>

        <Link
          to="/admin/users"
        >
          Users
        </Link>
      </nav>
    </aside>
  );
}