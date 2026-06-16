export default function Button({
  children,
  type = "button",
  variant = "primary",
  className = "",
  ...props
}) {
  const variants = {
    primary:
      "bg-blue-600 hover:bg-blue-700 text-white",

    secondary:
      "bg-slate-900 hover:bg-slate-800 text-white",

    outline:
      "border border-slate-300 bg-white hover:bg-slate-100",
  };

  return (
    <button
      type={type}
      className={`
      px-5
      py-2.5
      rounded-xl
      font-medium
      transition
      cursor-pointer
      ${variants[variant]}
      ${className}
      `}
      {...props}
    >
      {children}
    </button>
  );
}