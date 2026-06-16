import { supabase } from "./supabase";

export const categoryService = {
  async getCategories() {
    const { data, error } =
      await supabase
        .from("categories")
        .select("*")
        .order("name");

    if (error) throw error;

    return data;
  },

  async createCategory(name) {
    const { error } =
      await supabase
        .from("categories")
        .insert([
          {
            name,
          },
        ]);

    if (error) throw error;
  },

  async updateCategory(
    id,
    name
  ) {
    const { error } =
      await supabase
        .from("categories")
        .update({
          name,
        })
        .eq("id", id);

    if (error) throw error;
  },

  async deleteCategory(id) {
    const { error } =
      await supabase
        .from("categories")
        .delete()
        .eq("id", id);

    if (error) throw error;
  },
};