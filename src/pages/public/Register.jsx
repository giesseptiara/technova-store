import { useState } from "react";
import { useForm } from "react-hook-form";

import { Link, useNavigate } from "react-router-dom";

import { authService } from "../../services/authService";

export default function Register() {
  const navigate = useNavigate();

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  const {
    register,
    handleSubmit,
    watch,
  } = useForm();

  const password =
    watch("password");

  const onSubmit = async (data) => {
    try {
      setLoading(true);

      await authService.register({
        fullName: data.fullName,
        email: data.email,
        password: data.password,
      });

      navigate("/login");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="
      min-h-screen
      bg-gradient-to-br
      from-slate-100
      via-white
      to-blue-100
      flex
      items-center
      justify-center
      px-6
      py-16
      "
    >
      <div
        className="
        w-full
        max-w-lg
        "
      >
        <div className="text-center mb-10">

          <Link
            to="/"
            className="
            text-5xl
            font-black
            text-slate-900
            tracking-tight
            "
          >
            TechNova
          </Link>

          <p
            className="
            mt-3
            text-slate-500
            "
          >
            Premium Technology Store
          </p>

        </div>

        <div
          className="
          bg-white
          rounded-[32px]
          shadow-2xl
          border
          border-slate-200
          p-10
          "
        >
          <div className="mb-8">

            <h1
              className="
              text-4xl
              font-bold
              text-slate-900
              "
            >
              Create Account
            </h1>

            <p
              className="
              mt-3
              text-slate-500
              "
            >
              Join TechNova and access
              thousands of premium
              technology products.
            </p>

          </div>

          {error && (
            <div
              className="
              bg-red-50
              text-red-600
              border
              border-red-200
              p-4
              rounded-xl
              mb-6
              "
            >
              {error}
            </div>
          )}

          <form
            onSubmit={handleSubmit(
              onSubmit
            )}
            className="space-y-5"
          >
            <div>
              <label className="block text-sm font-medium mb-2">
                Full Name
              </label>

              <input
                {...register("fullName")}
                placeholder="John Doe"
                className="
                w-full
                h-12
                px-4
                rounded-xl
                border
                border-slate-300
                focus:outline-none
                focus:ring-4
                focus:ring-blue-100
                focus:border-blue-500
                transition
                "
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Email Address
              </label>

              <input
                type="email"
                {...register("email")}
                placeholder="john@email.com"
                className="
                w-full
                h-12
                px-4
                rounded-xl
                border
                border-slate-300
                focus:outline-none
                focus:ring-4
                focus:ring-blue-100
                focus:border-blue-500
                transition
                "
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Password
              </label>

              <input
                type="password"
                {...register("password")}
                placeholder="••••••••"
                className="
                w-full
                h-12
                px-4
                rounded-xl
                border
                border-slate-300
                focus:outline-none
                focus:ring-4
                focus:ring-blue-100
                focus:border-blue-500
                transition
                "
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Confirm Password
              </label>

              <input
                type="password"
                {...register(
                  "confirmPassword",
                  {
                    validate:
                      (value) =>
                        value === password ||
                        "Password tidak sama",
                  }
                )}
                placeholder="••••••••"
                className="
                w-full
                h-12
                px-4
                rounded-xl
                border
                border-slate-300
                focus:outline-none
                focus:ring-4
                focus:ring-blue-100
                focus:border-blue-500
                transition
                "
              />
            </div>

            <button
              disabled={loading}
              className="
              w-full
              h-12
              bg-blue-600
              hover:bg-blue-700
              text-white
              rounded-xl
              font-semibold
              transition
              "
            >
              {loading
                ? "Creating..."
                : "Create Account"}
            </button>
          </form>

          <div
            className="
            mt-8
            text-center
            text-slate-500
            "
          >
            Already have an account?

            <Link
              to="/login"
              className="
              ml-2
              text-blue-600
              font-semibold
              "
            >
              Sign In
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}