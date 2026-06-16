import { useEffect, useState } from "react";

import { Link } from "react-router-dom";

import AdminLayout from "../../layouts/AdminLayout";

import {
  adminProductService,
} from "../../services/adminProductService";

export default function ProductsAdmin() {
  const [products, setProducts] =
    useState([]);

  const loadProducts =
    async () => {
      const data =
        await adminProductService.getProducts();

      setProducts(data);
    };

  useEffect(() => {
    loadProducts();
  }, []);

  const handleDelete =
    async (id) => {
      const confirmed =
        window.confirm(
          "Delete this product?"
        );

      if (!confirmed) return;

      await adminProductService.deleteProduct(
        id
      );

      loadProducts();
    };

  return (
    <AdminLayout>
      <div className="flex justify-between mb-8">
        <h1 className="text-3xl font-bold">
          Products
        </h1>

        <Link
          to="/admin/products/new"
          className="
          bg-blue-600
          text-white
          px-5
          py-2
          rounded-xl
          "
        >
          Add Product
        </Link>
      </div>

      <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b">
              <th className="p-4">
                Image
              </th>
              <th>Name</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {products.map(
              (product) => (
                <tr
                  key={product.id}
                  className="border-b"
                >
                  <td className="p-4">
                    <img
                      src={
                        product.image_url
                      }
                      alt={
                        product.name
                      }
                      className="w-16 h-16 object-cover rounded"
                    />
                  </td>

                  <td>
                    {product.name}
                  </td>

                  <td>
                    Rp{" "}
                    {Number(
                      product.price
                    ).toLocaleString()}
                  </td>

                  <td>
                    {product.stock}
                  </td>

                  <td>
                    <div className="flex gap-3">
                      <Link
                        to={`/admin/products/edit/${product.id}`}
                      >
                        Edit
                      </Link>

                      <button
                        className="text-red-500"
                        onClick={() =>
                          handleDelete(
                            product.id
                          )
                        }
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
      </div>
    </AdminLayout>
  );
}