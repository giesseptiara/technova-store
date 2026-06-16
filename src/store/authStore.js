import { create } from "zustand";

export const useAuthStore =
  create((set) => ({
    user: null,
    userProfile: null,

    setUser: (user) =>
      set({ user }),

    setUserProfile:
      (profile) =>
        set({
          userProfile:
            profile,
        }),
  }));