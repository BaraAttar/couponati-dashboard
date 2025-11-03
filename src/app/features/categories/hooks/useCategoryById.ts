import { useState, useEffect } from "react";
import { AxiosError } from "axios";
import { toast } from "sonner";
import { getCategoryById } from "../services/categoriesService";
import { CategoryType } from "../types/category.types";

export function useCategoryById(id: string | null) {
    const [category, setCategory] = useState<CategoryType | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        if (!id) return;

        let cancelled = false;

        const fetch = async () => {
            try {
                setLoading(true);
                setError("");

                const res = await getCategoryById(id);

                if (!cancelled && res.success) {
                    setCategory(res.data);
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

        fetch();

        return () => {
            cancelled = true;
        };
    }, [id]);

    return { category, loading, error };
}
