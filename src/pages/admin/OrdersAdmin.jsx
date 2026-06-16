import { useEffect, useState } from "react";
import AdminLayout from "../../layouts/AdminLayout";
import { orderService } from "../../services/orderService";

export default function OrdersAdmin() {

  const [orders,
    setOrders] =
    useState([]);

  const loadOrders =
    async () => {

      const data =
        await orderService.getAllOrders();

      setOrders(data);
    };

  useEffect(() => {
    loadOrders();
  }, []);

  const changeStatus =
    async (
      id,
      status
    ) => {

      await orderService.updateStatus(
        id,
        status
      );

      loadOrders();
    };

  return (
    <AdminLayout>

      <h1
        className="
        text-3xl
        font-bold
        mb-8
        "
      >
        Orders
      </h1>

      <div
        className="
        bg-white
        rounded-2xl
        overflow-hidden
        "
      >

        <table
          className="w-full"
        >
          <thead>
            <tr>

              <th>ID</th>

              <th>Customer</th>

              <th>Total</th>

              <th>Payment</th>

              <th>Status</th>

              <th>Action</th>

            </tr>
          </thead>

          <tbody>

            {orders.map(
              (order) => (

                <tr
                  key={order.id}
                >

                  <td>
                    #{order.id}
                  </td>

                  <td>
                    {
                      order.customer_name
                    }
                  </td>

                  <td>
                    Rp{" "}
                    {Number(
                      order.total_price
                    ).toLocaleString()}
                  </td>

                  <td>
                    {
                      order.payment_method
                    }
                  </td>

                  <td>
                    {order.status}
                  </td>

                  <td>

                    <div
                      className="
                      flex
                      gap-2
                      "
                    >

                      <button
                        onClick={() =>
                          changeStatus(
                            order.id,
                            "Approved"
                          )
                        }
                      >
                        Approve
                      </button>

                      <button
                        onClick={() =>
                          changeStatus(
                            order.id,
                            "Rejected"
                          )
                        }
                      >
                        Reject
                      </button>

                    </div>

                  </td>

                </tr>
              )
            )}

          </tbody>
        </table>

      </div>

    </AdminLayout>
  );
}