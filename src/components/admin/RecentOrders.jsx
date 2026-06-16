export default function RecentOrders({
  orders,
}) {
  return (
    <div
      className="
      bg-white
      rounded-2xl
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
            <div>
              <p className="font-medium">
                Order #{order.id}
              </p>

              <p
                className="
                text-sm
                text-slate-500
                "
              >
                {order.customer_name}
              </p>
            </div>

            <div className="text-right">
              <p>
                Rp{" "}
                {Number(
                  order.total_price
                ).toLocaleString()}
              </p>

              <span
                className="
                text-xs
                bg-yellow-100
                px-2
                py-1
                rounded
                "
              >
                {order.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}