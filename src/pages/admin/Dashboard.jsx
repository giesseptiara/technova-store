import { useEffect, useState } from "react";

import AdminLayout from "../../layouts/AdminLayout";

import { dashboardService } from "../../services/dashboardService";

export default function Dashboard() {
  const [stats, setStats] =
    useState(null);

  const [orders, setOrders] =
    useState([]);

  const [products, setProducts] =
    useState([]);

  useEffect(() => {
    const loadData = async () => {
      try {
        const statsData =
          await dashboardService.getStats();

        const ordersData =
          await dashboardService.getRecentOrders();

        const productsData =
          await dashboardService.getRecentProducts();

        setStats(statsData);
        setOrders(ordersData);
        setProducts(productsData);
      } catch (err) {
        console.log(err);
      }
    };

    loadData();
  }, []);

  if (!stats) {
    return (
      <AdminLayout>
        <p>Loading dashboard...</p>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>

      <div className="mb-10">
        <h1
          className="
          text-4xl
          font-bold
          "
        >
          Dashboard
        </h1>

        <p className="text-slate-500 mt-2">
          Store performance overview
        </p>
      </div>

      {/* STATS */}

      <div
        className="
        grid
        md:grid-cols-2
        xl:grid-cols-4
        gap-6
        mb-10
        "
      >
        <div className="bg-white rounded-3xl p-6 shadow-sm">
          <p className="text-slate-500">
            Revenue
          </p>

          <h2
            className="
            text-3xl
            font-bold
            mt-2
            text-green-600
            "
          >
            Rp{" "}
            {stats.revenue.toLocaleString()}
          </h2>
        </div>

        <div className="bg-white rounded-3xl p-6 shadow-sm">
          <p className="text-slate-500">
            Products
          </p>

          <h2 className="text-3xl font-bold mt-2">
            {stats.products}
          </h2>
        </div>

        <div className="bg-white rounded-3xl p-6 shadow-sm">
          <p className="text-slate-500">
            Orders
          </p>

          <h2 className="text-3xl font-bold mt-2">
            {stats.orders}
          </h2>
        </div>

        <div className="bg-white rounded-3xl p-6 shadow-sm">
          <p className="text-slate-500">
            Users
          </p>

          <h2 className="text-3xl font-bold mt-2">
            {stats.users}
          </h2>
        </div>
      </div>

      {/* QUICK ACTIONS */}

      <div className="flex flex-wrap gap-3 mb-10">

        <a
          href="/admin/products/create"
          className="
          bg-blue-600
          text-white
          px-5
          py-3
          rounded-xl
          "
        >
          Add Product
        </a>

        <a
          href="/admin/orders"
          className="
          bg-white
          border
          px-5
          py-3
          rounded-xl
          "
        >
          View Orders
        </a>

        <a
          href="/admin/users"
          className="
          bg-white
          border
          px-5
          py-3
          rounded-xl
          "
        >
          Manage Users
        </a>

      </div>

      {/* TABLES */}

      <div
        className="
        grid
        lg:grid-cols-2
        gap-6
        "
      >
        <div
          className="
          bg-white
          rounded-3xl
          shadow-sm
          p-6
          "
        >
          <h2
            className="
            text-xl
            font-bold
            mb-5
            "
          >
            Recent Orders
          </h2>

          <div className="space-y-4">

            {orders.map((order) => (
              <div
                key={order.id}
                className="
                flex
                justify-between
                border-b
                pb-3
                "
              >
                <span>
                  Order #{order.id}
                </span>

                <span>
                  Rp{" "}
                  {Number(
                    order.total_price
                  ).toLocaleString()}
                </span>
              </div>
            ))}

          </div>
        </div>

        <div
          className="
          bg-white
          rounded-3xl
          shadow-sm
          p-6
          "
        >
          <h2
            className="
            text-xl
            font-bold
            mb-5
            "
          >
            Latest Products
          </h2>

          <div className="space-y-4">

            {products.map((product) => (
              <div
                key={product.id}
                className="
                flex
                justify-between
                border-b
                pb-3
                "
              >
                <span>
                  {product.name}
                </span>

                <span>
                  Rp{" "}
                  {Number(
                    product.price
                  ).toLocaleString()}
                </span>
              </div>
            ))}

          </div>
        </div>
      </div>

    </AdminLayout>
  );
}