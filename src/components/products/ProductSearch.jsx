export default function ProductSearch({
  value,
  onChange,
}) {
  return (
    <input
      type="text"
      placeholder="Search products..."
      value={value}
      onChange={onChange}
      className="
      w-full
      p-4
      rounded-2xl
      border
      border-slate-300
      focus:outline-none
      focus:ring-4
      focus:ring-blue-100
      "
    />
  );
}