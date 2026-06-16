import { Link } from "react-router-dom";

export default function ProductCard({
  product
}) {
  return (
    <Link
      to={`/products/${product.id}`}
      className="
      bg-white
      rounded-2xl
      shadow-sm
      overflow-hidden
      hover:shadow-lg
      transition
      "
    >
      <img
        src={product.image_url}
        alt={product.name}
        className="
        h-56
        w-full
        object-cover
        "
      />

      <div className="p-4">

        <h3 className="font-semibold">
          {product.name}
        </h3>

        <p className="text-slate-500 text-sm mt-2">
          {product.category}
        </p>

        <p className="text-blue-600 font-bold mt-4">
          Rp {product.price}
        </p>

      </div>
    </Link>
  );
}