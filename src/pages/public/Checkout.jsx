import { useState } from "react";
import { useNavigate } from "react-router-dom";

import MainLayout from "../../layouts/MainLayout";

import { useCartStore } from "../../store/cartStore";
import { useAuthStore } from "../../store/authStore";

import { orderService } from "../../services/orderService";

export default function Checkout() {
  const navigate = useNavigate();

  const { user } = useAuthStore();

  const {
    cart,
    clearCart,
    getTotalPrice,
  } = useCartStore();

  const [form, setForm] = useState({
    customerName: "",
    customerPhone: "",
    shippingAddress: "",
    paymentMethod: "COD",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await orderService.createOrder({
        userId: user.id,
        customerName:
          form.customerName,
        customerPhone:
          form.customerPhone,
        shippingAddress:
          form.shippingAddress,
        paymentMethod:
          form.paymentMethod,
        totalPrice:
          getTotalPrice(),
        cartItems: cart,
      });

      clearCart();

      alert(
        "Order created successfully"
      );

      navigate("/orders");
    } catch (error) {
      console.error(error);

      alert(error.message);
    }
  };

  return (
    <MainLayout>
      <div className="max-w-4xl mx-auto py-10 px-4">
        <h1 className="text-4xl font-bold mb-8">
          Checkout
        </h1>

        <form
          onSubmit={handleSubmit}
          className="space-y-4"
        >
          <input
            placeholder="Full Name"
            className="border p-3 w-full rounded-xl"
            onChange={(e) =>
              setForm({
                ...form,
                customerName:
                  e.target.value,
              })
            }
          />

          <input
            placeholder="Phone"
            className="border p-3 w-full rounded-xl"
            onChange={(e) =>
              setForm({
                ...form,
                customerPhone:
                  e.target.value,
              })
            }
          />

          <textarea
            placeholder="Address"
            className="border p-3 w-full rounded-xl"
            onChange={(e) =>
              setForm({
                ...form,
                shippingAddress:
                  e.target.value,
              })
            }
          />

          <select
            className="border p-3 w-full rounded-xl"
            onChange={(e) =>
              setForm({
                ...form,
                paymentMethod:
                  e.target.value,
              })
            }
          >
            <option value="COD">
              COD
            </option>

            <option value="Bank Transfer">
              Bank Transfer
            </option>
          </select>

          <button
            className="bg-blue-600 text-white px-6 py-3 rounded-xl"
          >
            Place Order
          </button>
        </form>
      </div>
    </MainLayout>
  );
}