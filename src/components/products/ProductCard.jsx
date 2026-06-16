import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
  return (
    <Link
      to={`/products/${product.id}`}
      className="
      group
      bg-white
      rounded-3xl
      overflow-hidden
      border
      border-slate-200
      hover:shadow-xl
      transition-all
      duration-300
      "
    >
      <div className="overflow-hidden">
        <img
          src={product.image_url}
          alt={product.name}
          className="
          h-60
          w-full
          object-cover
          group-hover:scale-105
          transition
          duration-500
          "
        />
      </div>

      <div className="p-5">
        <span
          className="
          inline-block
          bg-blue-100
          text-blue-600
          text-xs
          px-3
          py-1
          rounded-full
          mb-3
          "
        >
          {product.categories?.name}
        </span>

        <h3
          className="
          font-semibold
          text-lg
          line-clamp-2
          "
        >
          {product.name}
        </h3>

        <p
          className="
          text-slate-500
          text-sm
          mt-2
          "
        >
          Premium technology product
        </p>

        <div className="mt-5">
          <span
            className="
            text-2xl
            font-bold
            text-blue-600
            "
          >
            Rp {product.price.toLocaleString()}
          </span>
        </div>
      </div>
    </Link>
  );
}