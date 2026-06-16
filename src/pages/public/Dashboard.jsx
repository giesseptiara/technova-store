import { useEffect, useState } from "react";

import AdminLayout from "../../layouts/AdminLayout";

import StatCard from "../../components/admin/StatCard";

import RecentOrders from "../../components/admin/RecentOrders";

import RecentProducts from "../../components/admin/RecentProducts";

import { dashboardService,} from "../../services/dashboardService";

export default function Dashboard() {
  const [stats, setStats] =
    useState(null);

  const [orders, setOrders] =
    useState([]);

  const [products, setProducts] =
    useState([]);

  useEffect(() => {
    const loadDashboard =
      async () => {
        const statsData =
          await dashboardService.getStats();

        const ordersData =
          await dashboardService.getRecentOrders();

        const productsData =
          await dashboardService.getRecentProducts();

        setStats(statsData);

        setOrders(ordersData);

        setProducts(productsData);
      };

    loadDashboard();
  }, []);

  if (!stats)
    return (
      <AdminLayout>
        <p>Loading Dashboard...</p>
      </AdminLayout>
    );

  return (
    <AdminLayout>
      <h1
        className="
        text-4xl
        font-bold
        mb-8
        "
      >
        Dashboard
      </h1>

      <div
        className="
        grid
        grid-cols-1
        md:grid-cols-2
        lg:grid-cols-4
        gap-6
        mb-8
        "
      >
        <StatCard
          title="Revenue"
          value={`Rp ${stats.revenue.toLocaleString()}`}
        />

        <StatCard
          title="Products"
          value={stats.products}
        />

        <StatCard
          title="Orders"
          value={stats.orders}
        />

        <StatCard
          title="Users"
          value={stats.users}
        />
      </div>

      <div
        className="
        grid
        lg:grid-cols-2
        gap-8
        "
      >
        <RecentOrders
          orders={orders}
        />

        <RecentProducts
          products={products}
        />
      </div>
    </AdminLayout>
  );
}