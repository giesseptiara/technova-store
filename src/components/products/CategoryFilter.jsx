export default function CategoryFilter({
  categories,
  selected,
  onSelect,
}) {
  return (
    <div className="flex gap-3 flex-wrap">
      <button
        onClick={() => onSelect("")}
        className="
        px-4
        py-2
        border
        rounded-lg
        "
      >
        All
      </button>

      {categories.map((cat) => (
        <button
          key={cat.id}
          onClick={() =>
            onSelect(cat.name)
          }
          className="
          px-4
          py-2
          border
          rounded-lg
          "
        >
          {cat.name}
        </button>
      ))}
    </div>
  );
}