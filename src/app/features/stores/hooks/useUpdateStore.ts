"use client";

import { useState } from "react";
import Cookies from "js-cookie";
import { toast } from "sonner";
import { AxiosError } from "axios";
import { updateStore } from "../services/storesService";
import { UpdateStoreBody } from "../types/store.types";

export function useUpdateStore() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const updateStoreAction = async (body: UpdateStoreBody) => {
        try {
            setLoading(true);
            setError("");

            const token = Cookies.get("token");
            if (!token) {
                toast.error("Unauthorized");
                return;
            }

            const res = await updateStore(body, token);

            if (res.success) {
                toast.success("Store updated successfully");
                console.log(res.data);
            }
        } catch (err) {
            if (err instanceof AxiosError) {
                const msg = err.response?.data?.message ?? "Server error";
                setError(msg);
                toast.error(msg);
            } else {
                setError("Unexpected error");
                toast.error("Unexpected error");
            }
        } finally {
            setLoading(false);
        }
    };

    return {
        loading,
        error,
        updateStoreAction,
    };
}
