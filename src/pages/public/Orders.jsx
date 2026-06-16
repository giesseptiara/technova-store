import {
  useEffect,
  useState,
} from "react";

import MainLayout
from "../../layouts/MainLayout";

import {
  useAuthStore,
} from "../../store/authStore";

import {
  orderService,
} from "../../services/orderService";

export default function Orders() {

  const { user } =
    useAuthStore();

  const [orders,
    setOrders] =
    useState([]);

  useEffect(() => {

    const loadOrders =
      async () => {

        const data =
          await orderService.getOrdersByUser(
            user.id
          );

        setOrders(data);
      };

    if (user)
      loadOrders();

  }, [user]);

  return (
    <MainLayout>

      <div
        className="
        max-w-6xl
        mx-auto
        py-10
        "
      >

        <h1
          className="
          text-4xl
          font-bold
          mb-8
          "
        >
          My Orders
        </h1>

        <div
          className="
          space-y-5
          "
        >

          {orders.map(
            (order) => (

              <div
                key={order.id}
                className="
                bg-white
                p-5
                rounded-2xl
                "
              >

                <h3>
                  Order #
                  {order.id}
                </h3>

                <p>
                  Status:
                  {order.status}
                </p>

                <p>
                  Payment:
                  {
                    order.payment_method
                  }
                </p>

                <p>
                  Total:
                  Rp{" "}
                  {Number(
                    order.total_price
                  ).toLocaleString()}
                </p>

              </div>
            )
          )}

        </div>

      </div>

    </MainLayout>
  );
}