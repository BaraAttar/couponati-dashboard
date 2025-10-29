import { useRouter } from "next/navigation";
import { useState } from "react";
import { registerUser } from "../services/authService";
import Cookies from "js-cookie";
import { useAuthStore } from "../store/useAuthStore";
import { AxiosError } from "axios";

export function useRegister() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const { setAuth } = useAuthStore();

    async function register(data: { userName: string; password: string }) {
        try {
            setLoading(true);
            setError("");
            const res = await registerUser(data);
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
                console.error("Register failed:", error.response?.data);
                setError(error.response?.data?.message || "Register failed");
            } else {
                setError("An unexpected error occurred");
            }
        } finally {
            setLoading(false);
        }
    }

    return { register, loading, error }

}