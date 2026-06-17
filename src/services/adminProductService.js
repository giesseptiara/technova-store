import { supabase } from "./supabase";

export const adminProductService = {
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
      .select("*")
      .eq("id", id)
      .single();

    if (error) throw error;

    return data;
  },

  async createProduct(product) {
    const { error } = await supabase
      .from("products")
      .insert([product]);

    if (error) throw error;
  },

  async updateProduct(id, data) {

  console.log(
    "UPDATE DATA:",
    data
  );

  const result =
    await supabase
      .from("products")
      .update(data)
      .eq("id", id)
      .select();

  console.log(result);

  if (result.error)
    throw result.error;

  return result.data;
},

  async deleteProduct(id) {
    const { error } = await supabase
      .from("products")
      .delete()
      .eq("id", id);

    if (error) throw error;
  },

  async uploadImage(file) {
  const filename =
    `${Date.now()}-${file.name}`;

  const { data, error } =
    await supabase.storage
      .from("product-images")
      .upload(filename, file);

  console.log("UPLOAD DATA:", data);
  console.log("UPLOAD ERROR:", error);

  if (error) throw error;

  const { data: publicUrl } =
    supabase.storage
      .from("product-images")
      .getPublicUrl(filename);

  return publicUrl.publicUrl;
}
};