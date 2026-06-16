import { useEffect } from "react";
import { supabase } from "../services/supabase";
import { useAuthStore } from "../store/authStore";

export default function useAuth() {
  const {
    setUser,
    setProfile,
    setLoading,
  } = useAuthStore();

  useEffect(() => {
    const loadProfile = async (
      user
    ) => {
      if (!user) {
        setProfile(null);
        return;
      }

      const { data } =
        await supabase
          .from("profiles")
          .select("*")
          .eq("id", user.id)
          .single();

      setProfile(data);
    };

    const init = async () => {
      const {
        data: { session },
      } =
        await supabase.auth.getSession();

      const user =
        session?.user || null;

      setUser(user);

      await loadProfile(user);

      setLoading(false);
    };

    init();

    const {
      data: listener,
    } =
      supabase.auth.onAuthStateChange(
        async (_, session) => {
          const user =
            session?.user || null;

          setUser(user);

          await loadProfile(user);
        }
      );

    return () =>
      listener.subscription.unsubscribe();
  }, []);
}