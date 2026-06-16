import { useForm } from "react-hook-form";

import { useNavigate } from "react-router-dom";

import MainLayout from "../../layouts/MainLayout";

import { useCartStore } from "../../store/cartStore";

import { orderService } from "../../services/orderService";

export default function Checkout() {
  const navigate = useNavigate();

  const {
    cart,
    getTotalPrice,
    clearCart,
  } = useCartStore();

  const {
    register,
    handleSubmit,
  } = useForm();

  const subtotal =
    getTotalPrice();

  const shipping =
    25000;

  const total =
    subtotal + shipping;

  const onSubmit =
    async (data) => {
      try {
        await orderService.createOrder({
          ...data,
          total_price: total,
        });

        clearCart();

        alert(
          "Order Created Successfully"
        );

        navigate("/orders");
      } catch (error) {
        console.log(error);

        alert(
          "Failed to create order"
        );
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
          Checkout
        </h1>

        <div
          className="
          grid
          lg:grid-cols-3
          gap-8
          "
        >
          {/* FORM */}

          <div className="lg:col-span-2">

            <form
              onSubmit={handleSubmit(
                onSubmit
              )}
              className="
              bg-white
              rounded-3xl
              border
              p-8
              space-y-5
              "
            >
              <h2
                className="
                text-2xl
                font-bold
                "
              >
                Shipping Information
              </h2>

              <input
                placeholder="Full Name"
                {...register(
                  "full_name"
                )}
                className="
                w-full
                border
                rounded-xl
                p-4
                "
              />

              <input
                placeholder="Email"
                {...register(
                  "email"
                )}
                className="
                w-full
                border
                rounded-xl
                p-4
                "
              />

              <input
                placeholder="Phone Number"
                {...register(
                  "phone"
                )}
                className="
                w-full
                border
                rounded-xl
                p-4
                "
              />

              <textarea
                rows="4"
                placeholder="Address"
                {...register(
                  "address"
                )}
                className="
                w-full
                border
                rounded-xl
                p-4
                "
              />

              <div>

                <label
                  className="
                  font-semibold
                  block
                  mb-3
                  "
                >
                  Payment Method
                </label>

                <select
                  {...register(
                    "payment_method"
                  )}
                  className="
                  w-full
                  border
                  rounded-xl
                  p-4
                  "
                >
                  <option>
                    COD
                  </option>

                  <option>
                    Bank Transfer
                  </option>
                </select>

              </div>

              <button
                className="
                bg-blue-600
                text-white
                px-8
                py-4
                rounded-xl
                "
              >
                Place Order
              </button>

            </form>

          </div>

          {/* SUMMARY */}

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
                  text-xl
                  font-bold
                  "
                >
                  <span>Total</span>

                  <span>
                    Rp{" "}
                    {total.toLocaleString()}
                  </span>
                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

    </MainLayout>
  );
}