import { supabase } from "./supabase";

export const userService = {
  async getUsers() {
    const { data, error } =
      await supabase
        .from("profiles")
        .select("*")
        .order("created_at", {
          ascending: false,
        });

    if (error) throw error;

    return data;
  },

  async updateRole(id, role) {
    const { error } =
      await supabase
        .from("profiles")
        .update({ role })
        .eq("id", id);

    if (error) throw error;
  },
};