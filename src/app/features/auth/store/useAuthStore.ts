import { create } from "zustand";
import { persist } from "zustand/middleware";
import { AdminType } from "../types/admin.model";

interface AuthState {
    user: AdminType | null;
    setAuth: (user: AdminType) => void;
    logout: () => void;
}

export const useAuthStore = create<AuthState>()(
    persist(
        (set) => ({
            user: null,
            setAuth: (user,) => set({ user }),
            logout: () => set({ user: null }),
        }),
        {
            name: "auth-storage",
        }
    )
)