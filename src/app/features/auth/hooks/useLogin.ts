"use client";
import { useState } from "react";
import { loginUser } from "../services/authService";
import { AxiosError } from "axios";
import Cookies from "js-cookie";
import { useRouter } from "next/navigation";
import { useAuthStore } from "../store/useAuthStore";

export function useLogin() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const { setAuth } = useAuthStore();

    async function login(data: { userName: string; password: string }) {
        try {
            setLoading(true);
            setError("");
            const res = await loginUser(data);
            console.log("Login success:", res);

            if (res.success === true) {
                Cookies.set("token", res.token, {
                    secure: true,
                    sameSite: "strict",
                });

                setAuth(res.admin);
                router.push("/dashboard");
            }
        } catch (error) {
            if (error instanceof AxiosError) {
                console.error("Login failed:", error.response?.data);
                setError(error.response?.data?.message || "Login failed");
            } else {
                setError("An unexpected error occurred");
            }
        } finally {
            setLoading(false);
        }
    }

    return { login, loading, error };
}
