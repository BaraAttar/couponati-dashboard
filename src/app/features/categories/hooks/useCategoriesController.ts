import { useCallback, useState } from "react";
import { getCategories } from "../services/categoriesService";
import { useCategoriesStore } from "../store/categories-list.store";

export function useCategoriesController() {
    const { setCategories, hasInitialLoad, markAsLoaded } = useCategoriesStore();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const loadCategories = useCallback(async (name?: string, force = false) => {
        if (!force && !name && hasInitialLoad) return;

        try {
            console.log("loadCategories");
            setLoading(true);
            setError("");

            // حدد أن الجلب الأول تم
            if (!name) {
                markAsLoaded();
            }

            const params = { name };
            const res = await getCategories(params);

            if (res.success) {
                setCategories(res.data);
            }

        } catch (err) {
            console.error(err);
            setError("Unexpected error");
        } finally {
            setLoading(false);
        }
    }, [hasInitialLoad, setCategories, markAsLoaded]);

    const refreshCategories = useCallback(() => loadCategories(undefined, true), [loadCategories]);


    return { loadCategories, refreshCategories, loading, error }
}
