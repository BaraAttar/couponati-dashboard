import { useState } from "react";
import { useCategoriesListStore } from "../store/categories-list.store";
import { getCategories } from "../services/categoriesService";

export function useCategoriesController() {
    const { setCategories, hasInitialLoad, markAsLoaded } = useCategoriesListStore();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const loadCategories = async (name?: string, force = false) => {
        if (!force && !name && hasInitialLoad) return;

        try {
            setLoading(true);
            setError("");

            // حدد أن الجلب الأول تم
            if (!name) {
                markAsLoaded();
            }

            const res = await getCategories(name);

            if (res.success) {
                setCategories(res.data);
            }

        } catch (err) {
            console.error(err);
            setError("Unexpected error");
        } finally {
            setLoading(false);
        }
    };

    const refreshSCategories = () => loadCategories(undefined, true);


    return { loadCategories, refreshSCategories, loading, error }
}
