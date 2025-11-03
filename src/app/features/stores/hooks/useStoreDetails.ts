import { useState, useEffect } from "react";
import { AxiosError } from "axios";
import { toast } from "sonner";
import { getStoreById } from "../services/storesService";
import { StoreType } from "../types/store.types";

// ✅ Hook جديد - يجلب البيانات تلقائياً عند تغيير الـ id
export function useStoreById(id: string | null) {
    const [store, setStore] = useState<StoreType | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        // إذا ما في id، لا تسوي شيء
        if (!id) return;

        let cancelled = false;

        const fetchStore = async () => {
            try {
                setLoading(true);
                setError("");

                const res = await getStoreById(id);

                // تحقق إذا الـ component لسه موجود
                if (!cancelled && res.success) {
                    setStore(res.data);
                }
            } catch (err) {
                if (cancelled) return;

                if (err instanceof AxiosError) {
                    const msg = err.response?.data?.message ?? "Server error";
                    toast.error(msg);
                    setError(msg);
                } else {
                    setError("Unexpected error");
                    toast.error("Unexpected error");
                }
            } finally {
                if (!cancelled) {
                    setLoading(false);
                }
            }
        };

        fetchStore();

        // Cleanup function - يمنع memory leaks
        return () => {
            cancelled = true;
        };
    }, [id]); // ✅ فقط id في الـ dependencies

    return { store, loading, error };
}