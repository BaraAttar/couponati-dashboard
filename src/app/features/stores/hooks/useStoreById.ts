import { useState, useCallback } from "react";
import { AxiosError } from "axios";
import { toast } from "sonner";
import { getStoreById } from "../services/storesService";
import { StoreType } from "../types/store.types";

export function useStoreDetailsController() {
    const [store, setStore] = useState<StoreType | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    // نستخدم useCallback لمنع إنشاء الدالة مع كل render
    const loadStore = useCallback(async (id: string) => {
        if (!id) return;

        try {
            console.log("useStoreDetailsController");
            setLoading(true);
            setError("");
            setStore(null); // تصفير الستور القديم (اختياري)

            const res = await getStoreById(id);

            if (res.success) {
                setStore(res.data);
            }
        } catch (err) {
            console.error(err);
            if (err instanceof AxiosError) {
                const msg = err.response?.data?.message ?? "Server error";
                toast.error(msg);
                setError(msg);
            } else {
                setError("Unexpected error");
                toast.error("Unexpected error");
            }
        } finally {
            setLoading(false);
        }
    }, []);

    return {
        store,
        loading,
        error,
        loadStore
    };
}