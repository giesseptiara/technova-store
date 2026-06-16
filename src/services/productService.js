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

  async createProduct(data) {
  const { error } =
    await supabase
      .from("products")
      .insert([data]);

  if (error) throw error;
},

async updateProduct(id, data) {
  const { error } =
    await supabase
      .from("products")
      .update(data)
      .eq("id", id);

  if (error) throw error;
},


async deleteProduct(id) {
  const { error } =
    await supabase
      .from("products")
      .delete()
      .eq("id", id);

  if (error) throw error;
},



};