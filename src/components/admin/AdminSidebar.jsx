import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users,
  FolderTree,
  Store,
  LogOut,
} from "lucide-react";

import {
  NavLink,
  useNavigate,
} from "react-router-dom";

import { authService } from "../../services/authService";

export default function AdminSidebar() {
  const navigate = useNavigate();

  const logout = async () => {
    await authService.logout();
    navigate("/login");
  };

  const menu = [
    {
      name: "Dashboard",
      icon: LayoutDashboard,
      path: "/admin",
    },
    {
      name: "Products",
      icon: Package,
      path: "/admin/products",
    },
    {
      name: "Orders",
      icon: ShoppingCart,
      path: "/admin/orders",
    },
    {
      name: "Users",
      icon: Users,
      path: "/admin/users",
    },
    {
      name: "Categories",
      icon: FolderTree,
      path: "/admin/categories",
    },
  ];

  return (
    <aside
      className="
      w-72
      bg-slate-900
      text-white
      flex
      flex-col
      "
    >
      <div className="p-6 border-b border-slate-800">
        <h1 className="text-2xl font-bold">
          TechNova
        </h1>

        <p className="text-slate-400 text-sm mt-1">
          Admin Panel
        </p>
      </div>

      <nav className="flex-1 p-4">

        <div className="space-y-2">

          {menu.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end
                className={({ isActive }) =>
                  `
                  flex
                  items-center
                  gap-3
                  px-4
                  py-3
                  rounded-xl
                  transition
                  ${
                    isActive
                      ? "bg-blue-600"
                      : "hover:bg-slate-800"
                  }
                `
                }
              >
                <Icon size={18} />

                {item.name}
              </NavLink>
            );
          })}
        </div>

      </nav>

      <div className="p-4 border-t border-slate-800 space-y-2">

        <button
          onClick={() => navigate("/")}
          className="
          flex
          items-center
          gap-3
          px-4
          py-3
          rounded-xl
          hover:bg-slate-800
          w-full
          "
        >
          <Store size={18} />
          Back to Store
        </button>

        <button
          onClick={logout}
          className="
          flex
          items-center
          gap-3
          px-4
          py-3
          rounded-xl
          hover:bg-red-600
          w-full
          "
        >
          <LogOut size={18} />
          Logout
        </button>

      </div>
    </aside>
  );
}