import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { authService } from "../../services/authService";

export default function Login() {

  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
  } = useForm();

  const onSubmit =
    async (data) => {

      try {

        await authService.login(
          data
        );

        navigate("/");

      } catch (err) {

        alert(err.message);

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

    </div>

  </div>
);
}