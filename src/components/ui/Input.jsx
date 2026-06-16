export default function Input({
  label,
  error,
  ...props
}) {
  return (
    <div className="space-y-2">
      <label className="text-sm font-medium">
        {label}
      </label>

      <input
        className="
        w-full
        border
        border-slate-300
        rounded-xl
        px-4
        py-3
        outline-none
        focus:border-blue-500
        "
        {...props}
      />

      {error && (
        <p className="text-red-500 text-sm">
          {error}
        </p>
      )}
    </div>
  );
}