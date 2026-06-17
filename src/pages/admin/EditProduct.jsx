import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import AdminLayout from "../../layouts/AdminLayout";

import { adminProductService } from "../../services/adminProductService";
import { categoryService } from "../../services/categoryService";

import Swal from "sweetalert2";

export default function EditProduct() {
  const { id } = useParams();

  const navigate = useNavigate();

  const [loading, setLoading] =
    useState(false);

  const [image, setImage] =
    useState(null);

  const [categories,
    setCategories] =
    useState([]);

  const [form, setForm] =
    useState({
      name: "",
      price: "",
      stock: "",
      description: "",
      category_id: "",
      image_url: "",
    });

  useEffect(() => {
    loadData();
  }, [id]);

  const loadData =
    async () => {
      try {
        const product =
          await adminProductService.getProduct(
            id
          );

        const categoryData =
          await categoryService.getCategories();

        setForm({
  name: product.name || "",
  price: product.price || "",
  stock: product.stock || "",
  description:
    product.description || "",
  category_id:
    product.category_id || "",
  image_url:
    product.image_url || "",
});

        setCategories(
          categoryData || []
        );
      } catch (err) {
        console.log(err);
      }
    };

  const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    setLoading(true);

    let imageUrl = form.image_url;

    if (image) {
      imageUrl =
        await adminProductService.uploadImage(
          image
        );
    }

    const payload = {
      name: form.name,
      description: form.description,
      price: Number(form.price),
      stock: Number(form.stock),
      category_id: form.category_id
        ? Number(form.category_id)
        : null,
      image_url: imageUrl,
    };

    await adminProductService.updateProduct(
      id,
      payload
    );

    await Swal.fire({
      icon: "success",
      title: "Success!",
      text: "Product updated successfully",
      confirmButtonColor: "#2563eb",
    });

    navigate("/admin/products");

  } catch (err) {
    console.log(err);

    Swal.fire({
      icon: "error",
      title: "Oops...",
      text:
        err.message ||
        "Failed to update product",
    });
  } finally {
    setLoading(false);
  }
};

    

  return (
    <AdminLayout>

      <div
        className="
        flex
        items-center
        justify-between
        mb-8
        "
      >
        <div>
          <h1
            className="
            text-4xl
            font-bold
            text-slate-900
            "
          >
            Edit Product
          </h1>

          <p
            className="
            text-slate-500
            mt-1
            "
          >
            Update product information
          </p>
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        className="
        bg-white
        rounded-3xl
        border
        border-slate-200
        shadow-sm
        p-8
        "
      >

        <div
          className="
          grid
          lg:grid-cols-2
          gap-8
          "
        >

          {/* LEFT */}

          <div
            className="
            space-y-5
            "
          >

            <div>
              <label
                className="
                text-sm
                font-medium
                text-slate-700
                mb-2
                block
                "
              >
                Product Name
              </label>

              <input
                value={form.name}
                onChange={(e) =>
                  setForm({
                    ...form,
                    name:
                      e.target.value,
                  })
                }
                className="
                w-full
                border
                rounded-xl
                px-4
                py-3
                "
              />
            </div>

            <div>
              <label
                className="
                text-sm
                font-medium
                text-slate-700
                mb-2
                block
                "
              >
                Price
              </label>

              <input
                type="number"
                value={form.price}
                onChange={(e) =>
                  setForm({
                    ...form,
                    price:
                      e.target.value,
                  })
                }
                className="
                w-full
                border
                rounded-xl
                px-4
                py-3
                "
              />
            </div>

            <div>
              <label
                className="
                text-sm
                font-medium
                text-slate-700
                mb-2
                block
                "
              >
                Stock
              </label>

              <input
                type="number"
                value={form.stock}
                onChange={(e) =>
                  setForm({
                    ...form,
                    stock:
                      e.target.value,
                  })
                }
                className="
                w-full
                border
                rounded-xl
                px-4
                py-3
                "
              />
            </div>

            <div>
              <label
                className="
                text-sm
                font-medium
                text-slate-700
                mb-2
                block
                "
              >
                Category
              </label>

              <select
                value={
                  form.category_id
                }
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
                      key={
                        category.id
                      }
                      value={
                        category.id
                      }
                    >
                      {category.name}
                    </option>
                  )
                )}
              </select>
            </div>

          </div>

          {/* RIGHT */}

          <div
            className="
            space-y-5
            "
          >

            <div>

              <label
                className="
                text-sm
                font-medium
                text-slate-700
                mb-2
                block
                "
              >
                Product Image
              </label>

              <input
                type="file"
                onChange={(e) =>
                  setImage(
                    e.target.files[0]
                  )
                }
                className="
                w-full
                border
                rounded-xl
                p-3
                "
              />

              {(image ||
                form.image_url) && (
                <img
                  src={
                    image
                      ? URL.createObjectURL(
                          image
                        )
                      : form.image_url
                  }
                  alt="Preview"
                  className="
                  mt-4
                  w-full
                  h-64
                  object-cover
                  rounded-2xl
                  border
                  "
                />
              )}
            </div>

            <div>
              <label
                className="
                text-sm
                font-medium
                text-slate-700
                mb-2
                block
                "
              >
                Description
              </label>

              <textarea
                rows="8"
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
                className="
                w-full
                border
                rounded-xl
                px-4
                py-3
                "
              />
            </div>

          </div>

        </div>

        <div
          className="
          flex
          justify-end
          gap-4
          mt-8
          pt-6
          border-t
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
            rounded-xl
            border
            border-slate-300
            font-medium
            hover:bg-slate-100
            "
          >
            Cancel
          </button>

          <button
            disabled={loading}
            className="
            px-6
            py-3
            rounded-xl
            bg-blue-600
            text-white
            font-medium
            hover:bg-blue-700
            "
          >
            {loading
              ? "Updating..."
              : "Update Product"}
          </button>

        </div>

      </form>

    </AdminLayout>
  );
}