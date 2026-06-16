export default function ProductSearch({
  value,
  onChange,
}) {
  return (
    <input
      type="text"
      placeholder="Search product..."
      value={value}
      onChange={onChange}
      className="
      w-full
      border
      rounded-xl
      px-4
      py-3
      "
    />
  );
}