import { Link } from "react-router-dom";
import MainLayout from "../../layouts/MainLayout";

export default function Home() {
  return (
    <MainLayout>

      <section
        className="
        max-w-7xl
        mx-auto
        px-6
        py-32
        "
      >
        <div className="max-w-3xl">

          <span
            className="
            bg-blue-100
            text-blue-600
            px-4
            py-2
            rounded-full
            text-sm
            "
          >
            Premium Technology Store
          </span>

          <h1
            className="
            text-6xl
            font-bold
            mt-6
            leading-tight
            "
          >
            Upgrade Your
            Tech Setup
          </h1>

          <p
            className="
            text-xl
            text-slate-600
            mt-6
            "
          >
            Discover premium laptops,
            keyboards, monitors,
            headsets and accessories
            for productivity and gaming.
          </p>

          <div
            className="
            flex
            gap-4
            mt-8
            "
          >
            <Link
              to="/products"
              className="
              bg-blue-600
              text-white
              px-6
              py-3
              rounded-xl
              "
            >
              Shop Now
            </Link>

            <Link
              to="/register"
              className="
              border
              px-6
              py-3
              rounded-xl
              "
            >
              Create Account
            </Link>
          </div>

        </div>
      </section>

    </MainLayout>
  );
}