import { useEffect, useState } from "react";

import MainLayout from "../../layouts/MainLayout";

import { orderService } from "../../services/orderService";

export default function Orders() {
  const [orders, setOrders] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    const loadOrders =
      async () => {
        try {
          const data =
            await orderService.getMyOrders();

          setOrders(data);
        } catch (error) {
          console.log(error);
        } finally {
          setLoading(false);
        }
      };

    loadOrders();
  }, []);

  const getStatusClass = (
    status
  ) => {
    switch (status) {
      case "Approved":
        return "bg-green-100 text-green-700";

      case "Rejected":
        return "bg-red-100 text-red-700";

      default:
        return "bg-yellow-100 text-yellow-700";
    }
  };

  return (
    <MainLayout>

      <div
        className="
        max-w-7xl
        mx-auto
        px-4
        py-12
        "
      >
        <h1
          className="
          text-5xl
          font-bold
          mb-10
          "
        >
          My Orders
        </h1>

        {loading ? (
          <p>Loading...</p>
        ) : orders.length === 0 ? (
          <div
            className="
            bg-white
            rounded-3xl
            border
            p-12
            text-center
            "
          >
            <h2
              className="
              text-2xl
              font-semibold
              "
            >
              No Orders Yet
            </h2>

            <p
              className="
              text-slate-500
              mt-3
              "
            >
              Start shopping and
              create your first order.
            </p>
          </div>
        ) : (
          <div className="space-y-6">

            {orders.map((order) => (
              <div
                key={order.id}
                className="
                bg-white
                border
                rounded-3xl
                p-6
                "
              >
                <div
                  className="
                  flex
                  flex-col
                  md:flex-row
                  md:items-center
                  md:justify-between
                  gap-4
                  "
                >
                  <div>

                    <h3
                      className="
                      font-bold
                      text-xl
                      "
                    >
                      Order #{order.id.slice(0, 8)}
                    </h3>

                    <p
                      className="
                      text-slate-500
                      mt-1
                      "
                    >
                      {new Date(
                        order.created_at
                      ).toLocaleString()}
                    </p>

                  </div>

                  <div
                    className={`
                    px-4
                    py-2
                    rounded-full
                    text-sm
                    font-medium
                    ${getStatusClass(
                      order.status
                    )}
                    `}
                  >
                    {order.status}
                  </div>
                </div>

                <div
                  className="
                  grid
                  md:grid-cols-3
                  gap-5
                  mt-6
                  "
                >
                  <div>
                    <p className="text-slate-500">
                      Payment
                    </p>

                    <h4 className="font-semibold">
                      {
                        order.payment_method
                      }
                    </h4>
                  </div>

                  <div>
                    <p className="text-slate-500">
                      Total
                    </p>

                    <h4
                      className="
                      font-semibold
                      text-blue-600
                      "
                    >
                      Rp{" "}
                      {order.total_price.toLocaleString()}
                    </h4>
                  </div>

                  <div>
                    <p className="text-slate-500">
                      Delivery
                    </p>

                    <h4 className="font-semibold">
                      Processing
                    </h4>
                  </div>
                </div>

              </div>
            ))}

          </div>
        )}
      </div>

    </MainLayout>
  );
}