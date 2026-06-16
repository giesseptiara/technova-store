import { useEffect, useState }
from "react";

import { useParams }
from "react-router-dom";

import {
  productService,
} from "../../services/productService";

import {
  useCartStore,
} from "../../store/cartStore";

import MainLayout
from "../../layouts/MainLayout";

export default function ProductDetail() {

  const { id } = useParams();

  const [product,
    setProduct] = useState(null);

  const addToCart =
    useCartStore(
      (state) =>
        state.addToCart
    );

  useEffect(() => {

    const fetchProduct =
      async () => {

        const data =
          await productService.getProduct(id);

        setProduct(data);
      };

    fetchProduct();

  }, [id]);

  if (!product)
    return (
      <p>Loading...</p>
    );

  return (
    <MainLayout>

      <div
        className="
        max-w-6xl
        mx-auto
        px-4
        py-10
        grid
        md:grid-cols-2
        gap-10
        "
      >

        <img
          src={product.image_url}
          alt={product.name}
          className="
          rounded-2xl
          "
        />

        <div>

          <h1
            className="
            text-4xl
            font-bold
            "
          >
            {product.name}
          </h1>

          <p
            className="
            mt-5
            text-slate-500
            "
          >
            {product.description}
          </p>

          <p
            className="
            text-3xl
            font-bold
            text-blue-600
            mt-6
            "
          >
            Rp{" "}
            {product.price.toLocaleString()}
          </p>

          <button
            onClick={() =>
              addToCart(product)
            }
            className="
            mt-8
            bg-blue-600
            text-white
            px-6
            py-3
            rounded-xl
            "
          >
            Add To Cart
          </button>

        </div>

      </div>

    </MainLayout>
  );
}