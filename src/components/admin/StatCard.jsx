export default function StatCard({
  title,
  value,
}) {
  return (
    <div
      className="
      bg-white
      p-6
      rounded-2xl
      shadow-sm
      "
    >
      <h3
        className="
        text-slate-500
        "
      >
        {title}
      </h3>

      <p
        className="
        text-3xl
        font-bold
        mt-3
        "
      >
        {value}
      </p>
    </div>
  );
}