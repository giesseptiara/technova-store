import { useEffect, useState } from "react";

import useProducts from "../../hooks/useProducts";

import {
  productService,
} from "../../services/productService";

import ProductGrid
from "../../components/products/ProductGrid";

import ProductSearch
from "../../components/products/ProductSearch";

import CategoryFilter
from "../../components/products/CategoryFilter";

import MainLayout
from "../../layouts/MainLayout";

export default function Products() {

  const {
    products,
    loading,
  } = useProducts();

  const [categories,
    setCategories] = useState([]);

  const [search,
    setSearch] = useState("");

  const [category,
    setCategory] = useState("");

  useEffect(() => {

    const loadCategories =
      async () => {

        const data =
          await productService.getCategories();

        setCategories(data);
      };

    loadCategories();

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
        py-10
        "
      >
        <h1
          className="
          text-4xl
          font-bold
          mb-8
          "
        >
          Products
        </h1>

        <div className="space-y-4 mb-8">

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