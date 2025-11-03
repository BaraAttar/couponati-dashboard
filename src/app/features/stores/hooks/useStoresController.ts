import { useState } from "react";
import { getStores } from "../services/storesService";
import { useStoresListStore } from "../store/stores-list.store";

export function useStoresController() {
    const { setStores, hasInitialLoad, markAsLoaded } = useStoresListStore();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const loadStores = async (name?: string, force = false) => {
        // منع الجلب التلقائي المتكرر (بدون بحث)
        if (!force && !name && hasInitialLoad) return;

        try {
            setLoading(true);
            setError("");

            // حدد أن الجلب الأول تم
            if (!name) {
                markAsLoaded();
            }

            const res = await getStores(name);

            if (res.success) {
                setStores(res.data);
            }

        } catch (err) {
            console.error(err);
            setError("Unexpected error");
        } finally {
            setLoading(false);
        }
    };

    const refreshStores = () => loadStores(undefined, true);

    return {
        loadStores,
        refreshStores,
        loading,
        error,
    };
}
