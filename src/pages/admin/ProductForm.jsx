import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import AdminLayout from "../../layouts/AdminLayout";

import { adminProductService } from "../../services/adminProductService";
import { categoryService } from "../../services/categoryService";
import Swal from "sweetalert2";

export default function ProductForm() {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const [image, setImage] = useState(null);

  const [preview, setPreview] = useState("");

  const [categories, setCategories] = useState([]);

  const [form, setForm] = useState({
    name: "",
    price: "",
    stock: "",
    description: "",
    category_id: "",
  });

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    const data =
      await categoryService.getCategories();

    setCategories(data || []);
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    setImage(file);

    setPreview(
      URL.createObjectURL(file)
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      let imageUrl = "";

      if (image) {
        imageUrl =
          await adminProductService.uploadImage(
            image
          );
      }

      await adminProductService.createProduct({
  ...form,
  image_url: imageUrl,
  price: Number(form.price),
  stock: Number(form.stock),
  category_id: form.category_id
    ? Number(form.category_id)
    : null,
});

await Swal.fire({
  icon: "success",
  title: "Product Created",
  text: "Product added successfully",
  confirmButtonColor: "#2563eb",
});

navigate("/admin/products");

    } catch (err) {
  Swal.fire({
    icon: "error",
    title: "Oops...",
    text: err.message,
    confirmButtonColor: "#ef4444",
  });
    } finally {
      setLoading(false);
    }
  };

  return (
    <AdminLayout>
      <div className="max-w-5xl mx-auto">

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900">
            Add Product
          </h1>

          <p className="text-slate-500 mt-2">
            Create a new product for your store.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="
          bg-white
          rounded-3xl
          shadow-sm
          border
          border-slate-200
          p-8
          "
        >

          <div className="grid md:grid-cols-2 gap-8">

            {/* LEFT */}

            <div>

              <label className="block mb-2 font-medium">
                Product Name
              </label>

              <input
                value={form.name}
                onChange={(e) =>
                  setForm({
                    ...form,
                    name: e.target.value,
                  })
                }
                className="
                w-full
                border
                border-slate-300
                rounded-xl
                px-4
                py-3
                focus:outline-none
                focus:ring-2
                focus:ring-blue-500
                "
                placeholder="MacBook Pro M4"
              />

              <label className="block mt-6 mb-2 font-medium">
                Price
              </label>

              <input
                type="number"
                value={form.price}
                onChange={(e) =>
                  setForm({
                    ...form,
                    price: e.target.value,
                  })
                }
                className="
                w-full
                border
                border-slate-300
                rounded-xl
                px-4
                py-3
                "
                placeholder="25000000"
              />

              <label className="block mt-6 mb-2 font-medium">
                Stock
              </label>

              <input
                type="number"
                value={form.stock}
                onChange={(e) =>
                  setForm({
                    ...form,
                    stock: e.target.value,
                  })
                }
                className="
                w-full
                border
                border-slate-300
                rounded-xl
                px-4
                py-3
                "
                placeholder="50"
              />

              <label className="block mt-6 mb-2 font-medium">
                Category
              </label>

              <select
                value={form.category_id}
                onChange={(e) =>
                  setForm({
                    ...form,
                    category_id:
                      e.target.value,
                  })
                }
                className="
                w-full
                border
                border-slate-300
                rounded-xl
                px-4
                py-3
                "
              >
                <option value="">
                  Select Category
                </option>

                {categories.map(
                  (category) => (
                    <option
                      key={category.id}
                      value={category.id}
                    >
                      {category.name}
                    </option>
                  )
                )}
              </select>

            </div>

            {/* RIGHT */}

            <div>

              <label className="block mb-2 font-medium">
                Product Image
              </label>

              <input
                type="file"
                onChange={handleImageChange}
                className="
                w-full
                border
                border-slate-300
                rounded-xl
                p-3
                "
              />

              <div
                className="
                mt-4
                h-72
                border-2
                border-dashed
                border-slate-300
                rounded-2xl
                overflow-hidden
                flex
                items-center
                justify-center
                "
              >
                {preview ? (
                  <img
                    src={preview}
                    alt="Preview"
                    className="
                    w-full
                    h-full
                    object-cover
                    "
                  />
                ) : (
                  <span className="text-slate-400">
                    Image Preview
                  </span>
                )}
              </div>

              <label className="block mt-6 mb-2 font-medium">
                Description
              </label>

              <textarea
                rows={6}
                value={form.description}
                onChange={(e) =>
                  setForm({
                    ...form,
                    description:
                      e.target.value,
                  })
                }
                className="
                w-full
                border
                border-slate-300
                rounded-xl
                px-4
                py-3
                "
                placeholder="Product description..."
              />

            </div>

          </div>

          <div
            className="
            flex
            justify-end
            gap-4
            mt-8
            "
          >

            <button
              type="button"
              onClick={() =>
                navigate(
                  "/admin/products"
                )
              }
              className="
              px-6
              py-3
              border
              rounded-xl
              "
            >
              Cancel
            </button>

            <button
              disabled={loading}
              className="
              px-6
              py-3
              bg-blue-600
              hover:bg-blue-700
              text-white
              rounded-xl
              font-medium
              "
            >
              {loading
                ? "Saving..."
                : "Create Product"}
            </button>

          </div>

        </form>

      </div>
    </AdminLayout>
  );
}