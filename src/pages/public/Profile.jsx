import { useEffect, useState } from "react";
import MainLayout from "../../layouts/MainLayout";
import { useAuthStore } from "../../store/authStore";
import { userService } from "../../services/userService";

export default function Profile() {

  const { user } =
    useAuthStore();

  const [profile,
    setProfile] =
    useState(null);

  useEffect(() => {

    const loadProfile =
      async () => {

        const data =
          await userService.getProfile(
            user.id
          );

        setProfile(data);
      };

    if (user)
      loadProfile();

  }, [user]);

  if (!profile)
    return (
      <p>Loading...</p>
    );

  return (
    <MainLayout>

      <div
        className="
        max-w-4xl
        mx-auto
        py-10
        "
      >

        <div
          className="
          bg-white
          rounded-2xl
          p-6
          "
        >

          <h1
            className="
            text-3xl
            font-bold
            mb-5
            "
          >
            Profile
          </h1>

          <p>
            Name:
            {
              profile.full_name
            }
          </p>

          <p>
            Email:
            {
              profile.email
            }
          </p>

          <p>
            Role:
            {
              profile.role
            }
          </p>

        </div>

      </div>

    </MainLayout>
  );
}