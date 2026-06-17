import { useForm } from "react-hook-form";
import {
  useNavigate,
  useLocation,
  Link,
} from "react-router-dom";

import Swal from "sweetalert2";

import { authService } from "../../services/authService";

export default function Login() {
  const navigate = useNavigate();

  const location = useLocation();

  const {
    register,
    handleSubmit,
  } = useForm();

  const onSubmit = async (data) => {
    try {
      await authService.login(data);

      await Swal.fire({
        icon: "success",
        title: "Login Successful",
        text: "Welcome back!",
        timer: 1500,
        showConfirmButton: false,
      });

      const redirectTo =
        location.state?.redirectTo || "/";

      navigate(redirectTo);

    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "Login Failed",
        text: err.message,
      });
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center">

      <div
        className="
        bg-white
        shadow-lg
        rounded-3xl
        p-10
        w-full
        max-w-md
        "
      >

        <h1 className="text-3xl font-bold">
          Welcome Back
        </h1>

        <p className="text-slate-500 mt-2 mb-8">
          Login to your TechNova account
        </p>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-4"
        >

          <input
            placeholder="Email"
            {...register("email")}
            className="
            border
            p-3
            w-full
            rounded-xl
            "
          />

          <input
            type="password"
            placeholder="Password"
            {...register("password")}
            className="
            border
            p-3
            w-full
            rounded-xl
            "
          />

          <button
            type="submit"
            className="
            w-full
            bg-blue-600
            text-white
            p-3
            rounded-xl
            "
          >
            Login
          </button>

        </form>

        <div className="mt-6 text-center">

          <p className="text-slate-500">
            Don't have an account?
          </p>

          <Link
            to="/register"
            className="
            text-blue-600
            font-semibold
            hover:underline
            "
          >
            Create Account
          </Link>

        </div>

      </div>

    </div>
  );
}