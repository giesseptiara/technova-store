import { useEffect, useState } from "react";

import MainLayout from "../../layouts/MainLayout";

import ProductCard from "../../components/products/ProductCard";

import { productService } from "../../services/productService";

export default function Home() {
  const [featuredProducts, setFeaturedProducts] =
    useState([]);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const data =
          await productService.getProducts();

        setFeaturedProducts(
          data.slice(0, 4)
        );
      } catch (error) {
        console.error(error);
      }
    };

    loadProducts();
  }, []);

  return (
    <MainLayout>

      {/* HERO */}

      <section className="bg-slate-900 text-white">
  <div className="max-w-7xl mx-auto px-4 py-24">

    <div className="max-w-4xl">

      <div>

  <span className="bg-blue-600 px-4 py-2 rounded-full text-sm">
    🚀 New Collection 2026
  </span>

  <h1 className="text-5xl md:text-7xl font-bold mt-6 leading-tight">
    Build Your
    <span className="text-blue-500">
      {" "}Dream Tech Setup
    </span>
  </h1>

  <p className="mt-6 text-slate-300 text-lg">
    Discover premium laptops,
    keyboards, monitors, gaming
    accessories and professional
    workstation equipment.
  </p>

  <div className="flex gap-4 mt-8">

    <a
      href="/products"
      className="
      bg-blue-600
      px-6
      py-3
      rounded-xl
      font-medium
      "
    >
      Shop Now
    </a>

    <a
      href="/register"
      className="
      border
      border-white
      px-6
      py-3
      rounded-xl
      "
    >
      Join Now
    </a>

  </div>

</div>

    </div>

  </div>
</section>

     
      {/* CATEGORIES */}

      <section className="py-10 bg-white">

  <div className="max-w-7xl mx-auto px-4">

    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

      <div className="text-center">
        <h3 className="text-3xl font-bold">
          500+
        </h3>
        <p>Products</p>
      </div>

      <div className="text-center">
        <h3 className="text-3xl font-bold">
          2K+
        </h3>
        <p>Customers</p>
      </div>

      <div className="text-center">
        <h3 className="text-3xl font-bold">
          50+
        </h3>
        <p>Brands</p>
      </div>

      <div className="text-center">
        <h3 className="text-3xl font-bold">
          24/7
        </h3>
        <p>Support</p>
      </div>

    </div>

  </div>

</section>

      <section className="py-20">
        <div
          className="
          max-w-7xl
          mx-auto
          px-4
          "
        >
          <h2
            className="
            text-4xl
            font-bold
            mb-10
            text-center
            "
          >
            Categories
          </h2>

          <div
            className="
            grid
            grid-cols-2
            md:grid-cols-5
            gap-5
            "
          >
            {[
              "Laptop",
              "Keyboard",
              "Mouse",
              "Monitor",
              "Headset",
            ].map((item) => (
              <div
                key={item}
                className="
                bg-white
                rounded-2xl
                shadow-sm
                p-8
                text-center
                hover:shadow-lg
                transition
                "
              >
                <h3
                  className="
                  font-semibold
                  text-lg
                  "
                >
                  {item}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}

      <section
        className="
        bg-slate-50
        py-20
        "
      >
        <div
          className="
          max-w-7xl
          mx-auto
          px-4
          "
        >
          <h2
            className="
            text-4xl
            font-bold
            mb-10
            "
          >
            Featured Products
          </h2>

          <div
            className="
            grid
            grid-cols-1
            md:grid-cols-2
            lg:grid-cols-4
            gap-6
            "
          >
            {featuredProducts.map(
              (product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                />
              )
            )}
          </div>
        </div>
      </section>

      {/* WHY US */}

      <section className="py-20">
        <div
          className="
          max-w-7xl
          mx-auto
          px-4
          "
        >
          <h2
            className="
            text-4xl
            font-bold
            text-center
            mb-14
            "
          >
            Why Choose TechNova
          </h2>

          <div
            className="
            grid
            md:grid-cols-3
            gap-8
            "
          >
            <div
              className="
              bg-white
              rounded-2xl
              shadow-sm
              p-8
              "
            >
              <h3
                className="
                font-bold
                text-xl
                "
              >
                Premium Products
              </h3>

              <p className="mt-4 text-slate-500">
                Carefully selected
                technology products.
              </p>
            </div>

            <div
              className="
              bg-white
              rounded-2xl
              shadow-sm
              p-8
              "
            >
              <h3
                className="
                font-bold
                text-xl
                "
              >
                Fast Delivery
              </h3>

              <p className="mt-4 text-slate-500">
                Reliable shipping across
                Indonesia.
              </p>
            </div>

            <div
              className="
              bg-white
              rounded-2xl
              shadow-sm
              p-8
              "
            >
              <h3
                className="
                font-bold
                text-xl
                "
              >
                Trusted Support
              </h3>

              <p className="mt-4 text-slate-500">
                Responsive customer
                service team.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}

      <section
        className="
        bg-slate-900
        text-white
        py-24
        "
      >
        <div
          className="
          max-w-4xl
          mx-auto
          text-center
          px-4
          "
        >
          <h2
            className="
            text-4xl
            font-bold
            "
          >
            Ready To Upgrade
            Your Setup?
          </h2>

          <p
            className="
            mt-5
            text-slate-300
            "
          >
            Browse our latest
            collection of technology
            products.
          </p>

          <a
            href="/products"
            className="
            inline-block
            mt-8
            bg-blue-600
            px-8
            py-4
            rounded-xl
            "
          >
            Explore Products
          </a>
        </div>
      </section>

    </MainLayout>
  );
}