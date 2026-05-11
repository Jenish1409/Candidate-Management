import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { AuthState } from "@/types";

// Dummy credentials
const VALID_EMAIL = "admin@upteky.com";
const VALID_PASSWORD = "admin123";

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,

      login: async (email: string, password: string) => {
        set({ isLoading: true });

        // Simulate API delay
        await new Promise((resolve) => setTimeout(resolve, 1000));

        if (email === VALID_EMAIL && password === VALID_PASSWORD) {
          set({
            user: {
              email: VALID_EMAIL,
              name: "Admin User",
              avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=admin",
              role: "Recruiter",
            },
            isAuthenticated: true,
            isLoading: false,
          });
          return true;
        }

        set({ isLoading: false });
        return false;
      },

      logout: () => {
        set({ user: null, isAuthenticated: false });
      },
    }),
    {
      name: "auth-storage",
    }
  )
);
