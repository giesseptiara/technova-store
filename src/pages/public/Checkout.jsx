import { useForm } from "react-hook-form";

import { useNavigate } from "react-router-dom";

import MainLayout from "../../layouts/MainLayout";

import { useCartStore } from "../../store/cartStore";

import { orderService } from "../../services/orderService";
import Swal from "sweetalert2";
import { supabase } from "../../services/supabase";
import { useState } from "react";

export default function Checkout() {
  const navigate = useNavigate();
  const [loading, setLoading] =
  useState(false);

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

  const onSubmit = async (data) => {
  try {
    setLoading(true);

    const {
      data: { user },
    } = await supabase.auth.getUser();

    await orderService.createOrder({
  userId: user.id,

  customerName:
    data.customer_name,

  customerPhone:
    data.customer_phone,

  shippingAddress:
    data.shipping_address,

  province:
    data.province,

  city:
    data.city,

  district:
    data.district,

  postalCode:
    data.postal_code,

  addressType:
    data.address_type,

  landmark:
    data.landmark,

  mapsLink:
    data.maps_link,

  paymentMethod:
    data.payment_method,

  totalPrice:
    total,

  cartItems:
    cart,
});

    clearCart();

    await Swal.fire({
      icon: "success",
      title: "Order Created",
      text:
        "Your order has been placed successfully.",
    });

    navigate("/orders");
  } catch (error) {
    console.log(error);

    Swal.fire({
      icon: "error",
      title: "Checkout Failed",
      text: error.message,
    });
  } finally {
    setLoading(false);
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
                {...register("customer_name", {
  required: true,
})}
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
                {...register("customer_phone", {
  required: true,
})}
                className="
                w-full
                border
                rounded-xl
                p-4
                "
              />

              <div className="grid md:grid-cols-2 gap-4">

  <input
    placeholder="Province"
    {...register("province")}
    className="
    border
    rounded-xl
    p-4
    "
  />

  <input
    placeholder="City / Regency"
    {...register("city")}
    className="
    border
    rounded-xl
    p-4
    "
  />

</div>

<div className="grid md:grid-cols-2 gap-4">

  <input
    placeholder="District"
    {...register("district")}
    className="
    border
    rounded-xl
    p-4
    "
  />

  <input
    placeholder="Postal Code"
    {...register("postal_code")}
    className="
    border
    rounded-xl
    p-4
    "
  />

</div>

<select
  {...register("address_type")}
  className="
  w-full
  border
  rounded-xl
  p-4
  "
>
  <option value="Home">
    Home
  </option>

  <option value="Office">
    Office
  </option>

  <option value="Apartment">
    Apartment
  </option>
</select>

<input
  placeholder="Nearest Landmark / Building"
  {...register("landmark")}
  className="
  w-full
  border
  rounded-xl
  p-4
  "
/>

<input
  placeholder="Google Maps Link"
  {...register("maps_link")}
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
  "shipping_address",
  {
    required: true,
  }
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
  {...register("payment_method")}
  className="
  w-full
  border
  rounded-xl
  p-4
  "
>
  <option value="QRIS">
    QRIS
  </option>

  <option value="BCA">
    BCA Transfer
  </option>

  <option value="BRI">
    BRI Transfer
  </option>

  <option value="BNI">
    BNI Transfer
  </option>

  <option value="Mandiri">
    Mandiri Transfer
  </option>
</select>

<div
  className="
  bg-blue-50
  border
  border-blue-200
  rounded-2xl
  p-5
  "
>
  <h3 className="font-bold mb-3">
    Payment Information
  </h3>

  <p>
    Bank BCA
  </p>

  <p className="font-semibold">
    1234567890
  </p>

  <p>
    PT TechNova Indonesia
  </p>

  <hr className="my-3" />

  <p className="text-sm text-slate-600">
    Please transfer according to
    your order total. Orders will
    be processed after payment
    verification.
  </p>
</div>

              </div>

<button
  disabled={loading}
  className="
  bg-blue-600
  text-white
  px-8
  py-4
  rounded-xl
  disabled:opacity-50
  "
>
  {loading
    ? "Processing..."
    : "Place Order"}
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

                  <div className="space-y-4 mb-6">

  {cart.map((item) => (

    <div
      key={item.id}
      className="
      flex
      gap-3
      items-center
      "
    >
      <img
        src={item.image_url}
        alt={item.name}
        className="
        w-16
        h-16
        rounded-lg
        object-cover
        "
      />

      <div className="flex-1">

        <h4 className="font-medium">
          {item.name}
        </h4>

        <p className="text-sm text-slate-500">
          Qty: {item.quantity}
        </p>

      </div>

      <span className="font-semibold">
        Rp{" "}
        {(
          item.price *
          item.quantity
        ).toLocaleString()}
      </span>

    </div>

  ))}

</div>

<div className="flex justify-between">
  <span>Items</span>

  <span>
    {cart.reduce(
      (sum, item) =>
        sum + item.quantity,
      0
    )}
  </span>
</div>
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