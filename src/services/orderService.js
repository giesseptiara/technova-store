import { supabase } from "./supabase";

export const orderService = {
  async createOrder({
  userId,
  customerName,
  customerPhone,
  shippingAddress,
  province,
  city,
  district,
  postalCode,
  addressType,
  landmark,
  mapsLink,
  paymentMethod,
  totalPrice,
  cartItems,
}){
    const { data: order, error } =
      await supabase
        .from("orders")
        .insert([
  {
  user_id: userId,
  customer_name: customerName,
  customer_phone: customerPhone,
  shipping_address: shippingAddress,

  province,
  city,
  district,
  postal_code: postalCode,
  address_type: addressType,
  landmark,
  maps_link: mapsLink,

  payment_method: paymentMethod,
  total_price: totalPrice,

  status: "Waiting Payment",
},
])
        .select()
        .single();

    if (error) throw error;

    const orderItems = cartItems.map(
      (item) => ({
        order_id: order.id,
        product_id: item.id,
        quantity: item.quantity,
        price: item.price,
      })
    );

    const { error: itemError } =
      await supabase
        .from("order_items")
        .insert(orderItems);

    if (itemError) throw itemError;

    return order;
  },

  async getUserOrders(userId) {
    const { data, error } =
      await supabase
        .from("orders")
        .select("*")
        .eq("user_id", userId)
        .order("created_at", {
          ascending: false,
        });

    if (error) throw error;

    return data;
  },

  async getAllOrders() {

  const { data, error } =
    await supabase
      .from("orders")
      .select(`
        *,
        profiles(
          full_name,
          email
        )
      `)
      .order(
        "created_at",
        { ascending:false }
      );

  if(error) throw error;

  return data;
},

async updateStatus(
  id,
  status
){

  const { error } =
    await supabase
      .from("orders")
      .update({
        status,
      })
      .eq("id", id);

  if(error) throw error;
},

async getMyOrders() {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data, error } =
    await supabase
      .from("orders")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", {
        ascending: false,
      });

  if (error) throw error;

  return data;
}


};