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

    const { data: revenue } =
      await supabase
        .from("orders")
        .select("total_price");

    const totalRevenue =
      revenue.reduce(
        (sum, order) =>
          sum +
          Number(
            order.total_price
          ),
        0
      );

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
};