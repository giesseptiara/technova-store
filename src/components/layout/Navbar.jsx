import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="bg-white border-b sticky top-0 z-50">
      <div
        className="
        max-w-7xl
        mx-auto
        px-6
        h-16
        flex
        items-center
        justify-between
        "
      >
        <Link
          to="/"
          className="
          text-2xl
          font-bold
          text-blue-600
          "
        >
          TechNova
        </Link>

        <nav
          className="
          flex
          items-center
          gap-6
          "
        >
          <Link to="/">
            Home
          </Link>

          <Link to="/products">
            Products
          </Link>

          <Link to="/cart">
            Cart
          </Link>

          <Link
            to="/login"
            className="
            bg-blue-600
            text-white
            px-4
            py-2
            rounded-lg
            "
          >
            Login
          </Link>
        </nav>
      </div>
    </header>
  );
}