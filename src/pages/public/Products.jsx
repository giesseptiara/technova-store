import { useEffect, useState } from "react";

import MainLayout from "../../layouts/MainLayout";

import useProducts from "../../hooks/useProducts";

import ProductGrid from "../../components/products/ProductGrid";
import ProductSearch from "../../components/products/ProductSearch";
import CategoryFilter from "../../components/products/CategoryFilter";

import { productService } from "../../services/productService";

export default function Products() {
  const { products, loading } =
    useProducts();

  const [categories, setCategories] =
    useState([]);

  const [search, setSearch] =
    useState("");

  const [category, setCategory] =
    useState("");

  useEffect(() => {
    const fetchCategories =
      async () => {
        const data =
          await productService.getCategories();

        setCategories(data);
      };

    fetchCategories();
  }, []);

  const filteredProducts =
    products.filter((product) => {
      const searchMatch =
        product.name
          .toLowerCase()
          .includes(
            search.toLowerCase()
          );

      const categoryMatch =
        category === ""
          ? true
          : product.categories?.name ===
            category;

      return (
        searchMatch &&
        categoryMatch
      );
    });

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
        <div className="mb-12">
          <h1
            className="
            text-5xl
            font-bold
            "
          >
            Browse Products
          </h1>

          <p
            className="
            text-slate-500
            mt-3
            "
          >
            Discover premium
            technology products.
          </p>
        </div>

        <div className="space-y-5 mb-10">
          <ProductSearch
            value={search}
            onChange={(e) =>
              setSearch(
                e.target.value
              )
            }
          />

          <CategoryFilter
            categories={categories}
            selected={category}
            onSelect={setCategory}
          />
        </div>

        {loading ? (
          <p>Loading...</p>
        ) : (
          <ProductGrid
            products={
              filteredProducts
            }
          />
        )}
      </div>
    </MainLayout>
  );
}