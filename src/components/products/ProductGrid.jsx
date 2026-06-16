import ProductCard from "./ProductCard";

export default function ProductGrid({
  products,
}) {
  if (products.length === 0)
    return (
      <div
        className="
        text-center
        py-20
        "
      >
        <h3
          className="
          text-2xl
          font-semibold
          "
        >
          No Products Found
        </h3>
      </div>
    );

  return (
    <div
      className="
      grid
      grid-cols-1
      sm:grid-cols-2
      lg:grid-cols-3
      xl:grid-cols-4
      gap-8
      "
    >
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
        />
      ))}
    </div>
  );
}