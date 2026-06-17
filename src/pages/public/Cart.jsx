import MainLayout from "../../layouts/MainLayout";

import { Link } from "react-router-dom";

import { useCartStore } from "../../store/cartStore";

import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../../services/supabase";

export default function Cart() {
  const {
    cart,
    addToCart,
    decreaseQuantity,
    removeFromCart,
    getTotalPrice,
  } = useCartStore();

  const subtotal =
    getTotalPrice();

  const shipping =
    subtotal > 0
      ? 25000
      : 0;

  const total =
    subtotal + shipping;

  const navigate = useNavigate();

useEffect(() => {
  checkUser();
}, []);

const checkUser = async () => {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    navigate("/login");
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
          Shopping Cart
        </h1>

        {cart.length === 0 ? (
          <div
            className="
            bg-white
            rounded-3xl
            p-12
            text-center
            border
            "
          >
            <h2
              className="
              text-2xl
              font-semibold
              "
            >
              Your cart is empty
            </h2>

            <p
              className="
              text-slate-500
              mt-3
              "
            >
              Browse products and
              start shopping.
            </p>

            <Link
              to="/products"
              className="
              inline-block
              mt-6
              bg-blue-600
              text-white
              px-6
              py-3
              rounded-xl
              "
            >
              Browse Products
            </Link>
          </div>
        ) : (
          <div
            className="
            grid
            lg:grid-cols-3
            gap-8
            "
          >
            {/* CART ITEMS */}

            <div className="lg:col-span-2 space-y-5">

              {cart.map((item) => (
                <div
                  key={item.id}
                  className="
                  bg-white
                  rounded-3xl
                  border
                  p-5
                  flex
                  flex-col
                  md:flex-row
                  gap-5
                  "
                >
                  <img
                    src={item.image_url}
                    alt={item.name}
                    className="
                    w-full
                    md:w-40
                    h-40
                    object-cover
                    rounded-2xl
                    "
                  />

                  <div className="flex-1">

                    <h3
                      className="
                      text-xl
                      font-semibold
                      "
                    >
                      {item.name}
                    </h3>

                    <p
                      className="
                      text-blue-600
                      font-bold
                      text-lg
                      mt-2
                      "
                    >
                      Rp{" "}
                      {item.price.toLocaleString()}
                    </p>

                    <div
                      className="
                      flex
                      items-center
                      gap-3
                      mt-5
                      "
                    >
                      <button
                        onClick={() =>
                          decreaseQuantity(
                            item.id
                          )
                        }
                        className="
                        w-10
                        h-10
                        rounded-lg
                        border
                        "
                      >
                        -
                      </button>

                      <span
                        className="
                        font-semibold
                        "
                      >
                        {item.quantity}
                      </span>

                      <button
                        onClick={() =>
                          addToCart(item)
                        }
                        className="
                        w-10
                        h-10
                        rounded-lg
                        border
                        "
                      >
                        +
                      </button>
                    </div>

                    <button
                      onClick={() =>
                        removeFromCart(
                          item.id
                        )
                      }
                      className="
                      mt-5
                      text-red-500
                      "
                    >
                      Remove Item
                    </button>

                  </div>
                </div>
              ))}

            </div>

            {/* ORDER SUMMARY */}

            <div>

              <div
                className="
                bg-white
                rounded-3xl
                border
                p-6
                sticky
                top-24
                "
              >
                <h2
                  className="
                  text-2xl
                  font-bold
                  mb-6
                  "
                >
                  Order Summary
                </h2>

                <div className="space-y-4">

                  <div className="flex justify-between">
                    <span>
                      Subtotal
                    </span>

                    <span>
                      Rp{" "}
                      {subtotal.toLocaleString()}
                    </span>
                  </div>

                  <div className="flex justify-between">
                    <span>
                      Shipping
                    </span>

                    <span>
                      Rp{" "}
                      {shipping.toLocaleString()}
                    </span>
                  </div>

                  <hr />

                  <div
                    className="
                    flex
                    justify-between
                    font-bold
                    text-xl
                    "
                  >
                    <span>Total</span>

                    <span>
                      Rp{" "}
                      {total.toLocaleString()}
                    </span>
                  </div>

                </div>

                <Link
                  to="/checkout"
                  className="
                  block
                  text-center
                  mt-8
                  bg-blue-600
                  hover:bg-blue-700
                  text-white
                  py-4
                  rounded-xl
                  font-semibold
                  transition
                  "
                >
                  Proceed To Checkout
                </Link>

              </div>

            </div>

          </div>
        )}
      </div>

    </MainLayout>
  );
}