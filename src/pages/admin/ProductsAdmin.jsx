import { useEffect, useState } from "react";

import {
  Link,
} from "react-router-dom";

import AdminLayout from "../../layouts/AdminLayout";

import {
  adminProductService,
} from "../../services/adminProductService";

import Swal from "sweetalert2";

export default function ProductsAdmin() {

  const [products,
    setProducts] =
    useState([]);

  const [search,
    setSearch] =
    useState("");

  const loadProducts =
    async () => {

      const data =
        await adminProductService.getProducts();

      setProducts(data || []);
    };

  useEffect(() => {
    loadProducts();
  }, []);

  const handleDelete =
    async (id) => {

      const result =
  await Swal.fire({
    title: "Delete Product?",
    text: "This action cannot be undone",
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Delete",
    cancelButtonText: "Cancel",
  });

if (!result.isConfirmed)
  return;

     await adminProductService.deleteProduct(id);

await Swal.fire({
  icon: "success",
  title: "Product Deleted",
  timer: 1500,
  showConfirmButton: false,
});

loadProducts();
    };

  const filteredProducts =
    products.filter(
      (product) =>
        product.name
          ?.toLowerCase()
          .includes(
            search.toLowerCase()
          )
    );

    const [currentPage, setCurrentPage] =
  useState(1);

const productsPerPage = 10;

const indexOfLastProduct =
  currentPage * productsPerPage;

const indexOfFirstProduct =
  indexOfLastProduct -
  productsPerPage;

const currentProducts =
  filteredProducts.slice(
    indexOfFirstProduct,
    indexOfLastProduct
  );

const totalPages =
  Math.ceil(
    filteredProducts.length /
      productsPerPage
  );

  return (
    <AdminLayout>

      <div
        className="
        flex
        justify-between
        items-center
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
            Products
          </h1>

          <p
            className="
            text-slate-500
            mt-1
            "
          >
            Manage your store products
          </p>

        </div>

        <Link
          to="/admin/products/new"
          className="
          bg-blue-600
          hover:bg-blue-700
          text-white
          px-5
          py-3
          rounded-xl
          font-medium
          "
        >
          + Add Product
        </Link>

      </div>

      <div
        className="
        grid
        md:grid-cols-3
        gap-6
        mb-8
        "
      >

        <div
          className="
          bg-white
          p-6
          rounded-2xl
          border
          "
        >
          <p className="text-slate-500">
            Total Products
          </p>

          <h2
            className="
            text-3xl
            font-bold
            mt-2
            "
          >
            {products.length}
          </h2>
        </div>

      </div>

      <div
        className="
        bg-white
        rounded-2xl
        border
        p-5
        mb-6
        "
      >

        <input
          value={search}
          onChange={(e) => {
  setSearch(e.target.value);
  setCurrentPage(1);
}}
          placeholder="Search product..."
          className="
          w-full
          border
          rounded-xl
          px-4
          py-3
          "
        />

      </div>

      <div
        className="
        bg-white
        rounded-2xl
        border
        overflow-hidden
        "
      >

        <table
          className="w-full"
        >

          <thead
            className="
            bg-slate-50
            "
          >
            <tr>

              <th className="p-4 text-left">
                Product
              </th>

              <th className="text-left">
                Price
              </th>

              <th className="text-left">
                Stock
              </th>

              <th className="text-left">
                Action
              </th>

            </tr>
          </thead>

          <tbody>

            {filteredProducts.length === 0 && (
              <tr>
                <td
                  colSpan="4"
                  className="
                  text-center
                  py-12
                  text-slate-500
                  "
                >
                  No products found
                </td>
              </tr>
            )}

            {filteredProducts.map(
              (product) => (

                <tr
                  key={product.id}
                  className="
                  border-t
                  hover:bg-slate-50
                  "
                >

                  <td className="p-4">

                    <div
                      className="
                      flex
                      items-center
                      gap-4
                      "
                    >

                      <img
                        src={
                          product.image_url
                        }
                        alt={
                          product.name
                        }
                        className="
                        w-16
                        h-16
                        rounded-xl
                        object-cover
                        border
                        "
                      />

                      <div>

                        <p
                          className="
                          font-semibold
                          "
                        >
                          {product.name}
                        </p>

                        <p
                          className="
                          text-sm
                          text-slate-500
                          "
                        >
                          ID #{product.id}
                        </p>

                      </div>

                    </div>

                  </td>

                  <td>
                    Rp{" "}
                    {Number(
                      product.price
                    ).toLocaleString()}
                  </td>

                  <td>

                    <span
                      className={`
                      px-3
                      py-1
                      rounded-full
                      text-sm
                      font-medium

                      ${
                        product.stock > 10
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }
                    `}
                    >
                      {product.stock}
                    </span>

                  </td>

                  <td>

                    <div
                      className="
                      flex
                      gap-3
                      "
                    >

                      <Link
                        to={`/admin/products/edit/${product.id}`}
                        className="
                        text-blue-600
                        font-medium
                        "
                      >
                        Edit
                      </Link>

                      <button
                        onClick={() =>
                          handleDelete(
                            product.id
                          )
                        }
                        className="
                        text-red-600
                        font-medium
                        "
                      >
                        Delete
                      </button>

                    </div>

                  </td>

                </tr>
              )
            )}

          </tbody>

        </table>

        <div
  className="
  flex
  justify-between
  items-center
  px-6
  py-4
  border-t
  "
>
  <p
    className="
    text-sm
    text-slate-500
    "
  >
    Showing{" "}
    {indexOfFirstProduct + 1}
    -
    {Math.min(
      indexOfLastProduct,
      filteredProducts.length
    )}{" "}
    of{" "}
    {filteredProducts.length}
    products
  </p>

  <div className="flex gap-2">

    <button
      disabled={
        currentPage === 1
      }
      onClick={() =>
        setCurrentPage(
          currentPage - 1
        )
      }
      className="
      px-4
      py-2
      border
      rounded-lg
      disabled:opacity-50
      "
    >
      Previous
    </button>

    {[...Array(totalPages)].map(
      (_, index) => (
        <button
          key={index}
          onClick={() =>
            setCurrentPage(
              index + 1
            )
          }
          className={`
            px-4
            py-2
            rounded-lg

            ${
              currentPage ===
              index + 1
                ? "bg-blue-600 text-white"
                : "border"
            }
          `}
        >
          {index + 1}
        </button>
      )
    )}

    <button
      disabled={
        currentPage ===
        totalPages
      }
      onClick={() =>
        setCurrentPage(
          currentPage + 1
        )
      }
      className="
      px-4
      py-2
      border
      rounded-lg
      disabled:opacity-50
      "
    >
      Next
    </button>

  </div>
</div>

      </div>

    </AdminLayout>
  );
}