import { supabase } from "./supabase";

export const dashboardService = {
  async getStats() {
    const [
      products,
      users,
      orders,
    ] = await Promise.all([
      supabase
        .from("products")
        .select("*", {
          count: "exact",
          head: true,
        }),

      supabase
        .from("profiles")
        .select("*", {
          count: "exact",
          head: true,
        }),

      supabase
        .from("orders")
        .select("*", {
          count: "exact",
          head: true,
        }),
    ]);

    const {
      data: revenueData,
    } = await supabase
      .from("orders")
      .select("total_price");

    const totalRevenue =
      revenueData?.reduce(
        (sum, item) =>
          sum +
          Number(item.total_price),
        0
      ) || 0;

    return {
      products:
        products.count || 0,

      users:
        users.count || 0,

      orders:
        orders.count || 0,

      revenue:
        totalRevenue,
    };
  },

  async getRecentOrders() {
    const { data, error } =
      await supabase
        .from("orders")
        .select("*")
        .order("created_at", {
          ascending: false,
        })
        .limit(5);

    if (error) throw error;

    return data;
  },

  async getRecentProducts() {
    const { data, error } =
      await supabase
        .from("products")
        .select("*")
        .order("created_at", {
          ascending: false,
        })
        .limit(5);

    if (error) throw error;

    return data;
  },
};