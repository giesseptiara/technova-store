import { useState }
from "react";

import AdminLayout
from "../../layouts/AdminLayout";

import {
  adminProductService,
}
from "../../services/adminProductService";

export default function ProductForm() {

  const [form,
    setForm] = useState({
      name: "",
      price: "",
      stock: "",
      description: "",
      category_id: "",
    });

  const [image,
    setImage] = useState(null);

  const handleSubmit =
    async (e) => {

      e.preventDefault();

      try {

        let imageUrl = "";

        if (image) {
          imageUrl =
            await adminProductService.uploadImage(
              image
            );
        }

        await adminProductService.createProduct({
          ...form,
          image_url:
            imageUrl,
        });

        alert(
          "Product created"
        );

      } catch (err) {

        alert(
          err.message
        );

      }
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
        Add Product
      </h1>

      <form
        onSubmit={handleSubmit}
        className="
        bg-white
        p-6
        rounded-2xl
        space-y-4
        "
      >
        <input
          placeholder="Product Name"
          className="border p-3 w-full"
          onChange={(e) =>
            setForm({
              ...form,
              name:
                e.target.value,
            })
          }
        />

        <input
          placeholder="Price"
          className="border p-3 w-full"
          onChange={(e) =>
            setForm({
              ...form,
              price:
                e.target.value,
            })
          }
        />

        <input
          placeholder="Stock"
          className="border p-3 w-full"
          onChange={(e) =>
            setForm({
              ...form,
              stock:
                e.target.value,
            })
          }
        />

        <textarea
          placeholder="Description"
          className="border p-3 w-full"
          onChange={(e) =>
            setForm({
              ...form,
              description:
                e.target.value,
            })
          }
        />

        <input
          type="file"
          onChange={(e) =>
            setImage(
              e.target.files[0]
            )
          }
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
          Save Product
        </button>

      </form>

    </AdminLayout>
  );
}