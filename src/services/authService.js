import { supabase } from "./supabase";
// services/authService.js


export const authService = {
  async register(data) {
    const { error } =
      await supabase.auth.signUp({
        email: data.email,
        password: data.password,
        options: {
          data: {
            full_name: data.fullName,
          },
        },
      });

    if (error) throw error;
  },

  async login(data) {
    const { error } =
      await supabase.auth.signInWithPassword({
        email: data.email,
        password: data.password,
      });

    if (error) throw error;
  },

  async logout() {
    const { error } =
      await supabase.auth.signOut();

    if (error) throw error;
  },

  async getCurrentUser() {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    return user;
  },

  async getUser() {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    return user;
  },
};