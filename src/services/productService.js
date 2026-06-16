import { supabase } from "./supabase";

export const productService = {
  async getProducts() {
    const { data, error } = await supabase
      .from("products")
      .select(`
        *,
        categories(name)
      `)
      .order("created_at", {
        ascending: false,
      });

    if (error) throw error;

    return data;
  },

  async getProduct(id) {
    const { data, error } = await supabase
      .from("products")
      .select(`
        *,
        categories(name)
      `)
      .eq("id", id)
      .single();

    if (error) throw error;

    return data;
  },

  async getCategories() {
    const { data, error } =
      await supabase
        .from("categories")
        .select("*");

    if (error) throw error;

    return data;
  },
};