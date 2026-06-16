import { useEffect, useState } from "react";
import AdminLayout from "../../layouts/AdminLayout";
import StatCard from "../../components/admin/StatCard";
import { dashboardService } from "../../services/dashboardService";


export default function Dashboard() {

  const [stats,
    setStats] = useState(null);

  useEffect(() => {

    const loadData =
      async () => {

        const data =
          await dashboardService.getStats();

        setStats(data);
      };

    loadData();

  }, []);

  if (!stats)
    return (
      <p>Loading...</p>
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
        grid-cols-4
        gap-6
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

    </AdminLayout>
  );
}