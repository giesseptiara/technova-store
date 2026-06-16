export default function CategoryFilter({
  categories,
  selected,
  onSelect,
}) {
  return (
    <div className="flex flex-wrap gap-3">
      <button
        onClick={() => onSelect("")}
        className={`
          px-5 py-2 rounded-full
          ${
            selected === ""
              ? "bg-blue-600 text-white"
              : "bg-white border"
          }
        `}
      >
        All
      </button>

      {categories.map((cat) => (
        <button
          key={cat.id}
          onClick={() =>
            onSelect(cat.name)
          }
          className={`
            px-5 py-2 rounded-full
            ${
              selected === cat.name
                ? "bg-blue-600 text-white"
                : "bg-white border"
            }
          `}
        >
          {cat.name}
        </button>
      ))}
    </div>
  );
}