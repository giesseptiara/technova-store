import MainLayout from "../../layouts/MainLayout";
import { useCartStore } from "../../store/cartStore";
import { Link } from "react-router-dom";

export default function Cart() {
  const {
    cart,
    addToCart,
    decreaseQuantity,
    removeFromCart,
    getTotalPrice,
  } = useCartStore();

  return (
    <MainLayout>
      <div className="max-w-6xl mx-auto px-4 py-10">
        <h1 className="text-4xl font-bold mb-8">
          Shopping Cart
        </h1>

        {cart.length === 0 ? (
          <p>Cart is empty</p>
        ) : (
          <>
            <div className="space-y-5">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="bg-white p-4 rounded-xl border flex justify-between"
                >
                  <div>
                    <h3 className="font-semibold">
                      {item.name}
                    </h3>

                    <p>
                      Rp{" "}
                      {item.price.toLocaleString()}
                    </p>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() =>
                        decreaseQuantity(item.id)
                      }
                    >
                      -
                    </button>

                    <span>
                      {item.quantity}
                    </span>

                    <button
                      onClick={() =>
                        addToCart(item)
                      }
                    >
                      +
                    </button>

                    <button
                      onClick={() =>
                        removeFromCart(item.id)
                      }
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10">
              <h2 className="text-2xl font-bold">
                Total:
                Rp{" "}
                {getTotalPrice().toLocaleString()}
              </h2>

              <Link
                to="/checkout"
                className="bg-blue-600 text-white px-6 py-3 rounded-xl inline-block mt-4"
              >
                Checkout
              </Link>
            </div>
          </>
        )}
      </div>
    </MainLayout>
  );
}