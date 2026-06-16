import {
  useEffect,
  useState,
} from "react";

import {
  useNavigate,
  useParams,
} from "react-router-dom";

import AdminLayout from "../../layouts/AdminLayout";

import {
  adminProductService,
} from "../../services/adminProductService";

export default function EditProduct() {
  const { id } = useParams();

  const navigate =
    useNavigate();

  const [form, setForm] =
    useState({
      name: "",
      price: "",
      stock: "",
      description: "",
    });

  useEffect(() => {
    const loadData =
      async () => {
        const product =
          await adminProductService.getProduct(
            id
          );

        setForm(product);
      };

    loadData();
  }, [id]);

  const handleSubmit =
    async (e) => {
      e.preventDefault();

      await adminProductService.updateProduct(
        id,
        form
      );

      navigate(
        "/admin/products"
      );
    };

  return (
    <AdminLayout>
      <h1 className="text-3xl font-bold mb-8">
        Edit Product
      </h1>

      <form
        onSubmit={handleSubmit}
        className="
        bg-white
        p-6
        rounded-2xl
        "
      >
        <div className="space-y-4">
          <input
            value={form.name}
            onChange={(e) =>
              setForm({
                ...form,
                name:
                  e.target.value,
              })
            }
            className="border p-3 w-full"
          />

          <input
            value={form.price}
            onChange={(e) =>
              setForm({
                ...form,
                price:
                  e.target.value,
              })
            }
            className="border p-3 w-full"
          />

          <input
            value={form.stock}
            onChange={(e) =>
              setForm({
                ...form,
                stock:
                  e.target.value,
              })
            }
            className="border p-3 w-full"
          />

          <textarea
            value={
              form.description
            }
            onChange={(e) =>
              setForm({
                ...form,
                description:
                  e.target.value,
              })
            }
            className="border p-3 w-full"
          />

          <button
            className="
            bg-blue-600
            text-white
            px-6
            py-3
            rounded-xl
            "
          >
            Update Product
          </button>
        </div>
      </form>
    </AdminLayout>
  );
}