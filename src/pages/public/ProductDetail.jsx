import { useEffect, useState } from "react";

import { useParams } from "react-router-dom";

import MainLayout from "../../layouts/MainLayout";

import ProductCard from "../../components/products/ProductCard";

import { productService } from "../../services/productService";

import { useCartStore } from "../../store/cartStore";

import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";
import { authService } from "../../services/authService";

export default function ProductDetail() {
    const navigate = useNavigate();

  const { id } = useParams();

  const [product, setProduct] =
    useState(null);

  const [relatedProducts,
    setRelatedProducts] =
    useState([]);

    

  const addToCart =
    useCartStore(
      (state) => state.addToCart
    );

  useEffect(() => {
    const loadProduct =
      async () => {
        try {
          const data =
            await productService.getProduct(id);

          setProduct(data);

          const allProducts =
            await productService.getProducts();

          const related =
            allProducts
              .filter(
                (item) =>
                  item.id !== data.id
              )
              .slice(0, 4);

          setRelatedProducts(
            related
          );
        } catch (error) {
          console.log(error);
        }
      };

    loadProduct();
  }, [id]);

  if (!product) {
    return (
      <MainLayout>
        <div className="max-w-7xl mx-auto px-4 py-20">
          Loading Product...
        </div>
      </MainLayout>
    );
  }



  const handleAddCart = async (
  product
) => {
  const user =
    await authService.getUser();

  if (!user) {
  const result = await Swal.fire({
    icon: "warning",
    title: "Login Required",
    text:
      "Please login first before adding products to cart",
    confirmButtonText: "Login Now",
    showCancelButton: true,
    cancelButtonText: "Cancel",
  });

  if (result.isConfirmed) {
    navigate("/login", {
      state: {
        redirectTo: `/products/${product.id}`,
      },
    });
  }

  return;
}

  addToCart(product);

  Swal.fire({
    icon: "success",
    title: "Added To Cart",
    timer: 1200,
    showConfirmButton: false,
  });
};

  return (
    <MainLayout>

      {/* PRODUCT DETAIL */}

      <section className="max-w-7xl mx-auto px-4 py-14">

        <div
          className="
          grid
          md:grid-cols-2
          gap-12
          "
        >

          {/* IMAGE */}

          <div>

            <div
              className="
              bg-white
              rounded-3xl
              overflow-hidden
              border
              "
            >
              <img
                src={product.image_url}
                alt={product.name}
                className="
                w-full
                h-[500px]
                object-cover
                "
              />
            </div>

          </div>

          {/* INFO */}

          <div>

            <span
              className="
              inline-block
              bg-blue-100
              text-blue-600
              px-4
              py-2
              rounded-full
              text-sm
              "
            >
              {product.categories?.name}
            </span>

            <h1
              className="
              text-5xl
              font-bold
              mt-5
              "
            >
              {product.name}
            </h1>

            <p
              className="
              text-4xl
              font-bold
              text-blue-600
              mt-6
              "
            >
              Rp{" "}
              {product.price.toLocaleString()}
            </p>

            <div
              className="
              mt-8
              p-6
              bg-white
              rounded-2xl
              border
              "
            >
              <h3
                className="
                font-semibold
                text-lg
                mb-3
                "
              >
                Description
              </h3>

              <p className="text-slate-600 leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* FEATURES */}

            <div className="mt-8">

              <h3
                className="
                text-xl
                font-semibold
                mb-4
                "
              >
                Product Highlights
              </h3>

              <ul className="space-y-3">

                <li>
                  ✅ Premium Quality
                </li>

                <li>
                  ✅ Official Warranty
                </li>

                <li>
                  ✅ Fast Delivery
                </li>

                <li>
                  ✅ Secure Packaging
                </li>

              </ul>

            </div>

            {/* STOCK */}

            <div
              className="
              mt-8
              flex
              items-center
              gap-3
              "
            >
              <div
                className="
                w-3
                h-3
                bg-green-500
                rounded-full
                "
              />

              <span>
                In Stock
              </span>
            </div>

            {/* BUTTON */}

            <button
  onClick={() =>
    handleAddCart(product)
  }
              className="
              mt-8
              w-full
              md:w-auto
              bg-blue-600
              hover:bg-blue-700
              text-white
              px-8
              py-4
              rounded-xl
              font-semibold
              transition
              "
            >
              Add To Cart
            </button>

          </div>

        </div>

      </section>

      {/* RELATED PRODUCTS */}

      <section
        className="
        bg-white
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
            Related Products
          </h2>

          <div
            className="
            grid
            grid-cols-1
            md:grid-cols-2
            lg:grid-cols-4
            gap-8
            "
          >
            {relatedProducts.map(
              (item) => (
                <ProductCard
                  key={item.id}
                  product={item}
                />
              )
            )}
          </div>

        </div>
      </section>

    </MainLayout>
  );
}