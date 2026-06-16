import { useForm }
from "react-hook-form";

import { useNavigate }
from "react-router-dom";

import { authService }
from "../../services/authService";

export default function Register() {

  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
  } = useForm();

  const onSubmit =
    async (data) => {

      try {

        await authService.register(
          data
        );

        alert(
          "Register success"
        );

        navigate("/login");

      } catch (err) {

        alert(err.message);

      }
    };

  return (
    <div
      className="
      max-w-md
      mx-auto
      mt-20
      "
    >
      <h1
        className="
        text-3xl
        font-bold
        mb-6
        "
      >
        Register
      </h1>

      <form
        onSubmit={handleSubmit(
          onSubmit
        )}
        className="space-y-4"
      >

        <input
          placeholder="Full Name"
          {...register(
            "fullName"
          )}
          className="
          border
          p-3
          w-full
          rounded-lg
          "
        />

        <input
          placeholder="Email"
          {...register("email")}
          className="
          border
          p-3
          w-full
          rounded-lg
          "
        />

        <input
          type="password"
          placeholder="Password"
          {...register(
            "password"
          )}
          className="
          border
          p-3
          w-full
          rounded-lg
          "
        />

        <button
          className="
          bg-blue-600
          text-white
          p-3
          w-full
          rounded-lg
          "
        >
          Register
        </button>

      </form>
    </div>
  );
}