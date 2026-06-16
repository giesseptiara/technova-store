export default function RecentProducts({
  products,
}) {
  return (
    <div
      className="
      bg-white
      rounded-2xl
      shadow-sm
      p-6
      "
    >
      <h2
        className="
        text-xl
        font-bold
        mb-5
        "
      >
        Recent Products
      </h2>

      <div className="space-y-4">
        {products.map((product) => (
          <div
            key={product.id}
            className="
            flex
            items-center
            gap-4
            "
          >
            <img
              src={product.image_url}
              alt={product.name}
              className="
              w-14
              h-14
              rounded-lg
              object-cover
              "
            />

            <div>
              <p className="font-medium">
                {product.name}
              </p>

              <p
                className="
                text-sm
                text-slate-500
                "
              >
                Rp{" "}
                {Number(
                  product.price
                ).toLocaleString()}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}