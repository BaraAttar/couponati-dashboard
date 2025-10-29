"use client";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";
import { useAuthStore } from "../store/useAuthStore";

export function useLogout() {
    const router = useRouter();
    const { logout } = useAuthStore();

    function signout() {
        Cookies.remove("token");
        logout();
        router.push("/login");
    }

    return { signout };
}
