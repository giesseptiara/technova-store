import { useEffect } from "react";

import { supabase } from "../services/supabase";

import { useAuthStore } from "../store/authStore";

export default function AuthProvider({
  children,
}) {
  const {
    setUser,
    setProfile,
    setLoading,
  } = useAuthStore();

  useEffect(() => {
    const loadUser =
      async () => {
        const {
          data: { user },
        } =
          await supabase.auth.getUser();

        if (user) {
          setUser(user);

          const { data } =
            await supabase
              .from("profiles")
              .select("*")
              .eq(
                "id",
                user.id
              )
              .single();

          setProfile(data);
        }

        setLoading(false);
      };

    loadUser();

    const {
      data: listener,
    } =
      supabase.auth.onAuthStateChange(
        async (
          event,
          session
        ) => {
          const user =
            session?.user ||
            null;

          setUser(user);

          if (user) {
            const { data } =
              await supabase
                .from(
                  "profiles"
                )
                .select("*")
                .eq(
                  "id",
                  user.id
                )
                .single();

            setProfile(data);
          } else {
            setProfile(null);
          }
        }
      );

    return () =>
      listener.subscription.unsubscribe();
  }, []);

  return children;
}