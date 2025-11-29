import { useState } from "react";
import { getStores } from "../services/storesService";
import { useStoresListStore } from "../store/stores-list.store";

interface LoadStoresParams {
    name?: string;
    limit?: number;
    page?: number;
    force?: boolean;
}

export function useStoresController() {
    const { setStores, hasInitialLoad, markAsLoaded, setTotalCount, setRemainingPages, setPage, page, remainingPages } = useStoresListStore();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const loadStores = async ({ name, limit = 10, page, force = false }: LoadStoresParams = {}) => {
        // منع الجلب التلقائي المتكرر (بدون بحث)
        if (!force && !name && hasInitialLoad && !page) return;

        try {
            console.log("loadStores");
            setLoading(true);
            setError("");

            // حدد أن الجلب الأول تم
            if (!name) {
                markAsLoaded();
            }

            const params = { name, page, limit };

            const res = await getStores(params);

            if (res.success) {
                setStores(res.data);
                if (res.pagination) {
                    setPage(res.pagination.page);
                    setTotalCount(res.pagination.totalCount);
                    setRemainingPages(res.pagination.remainingPages);
                }
            }

            console.log(res);
        } catch (err) {
            console.error(err);
            setError("Unexpected error");
        } finally {
            setLoading(false);
        }
    };

    const refreshStores = () => loadStores({ force: true });
    const nextPage = () => {
        if (remainingPages <= 0) {
            return
        }
        loadStores({ page: page + 1 })
    };
    const previousPage = () => {
        if (page == 1) {
            return
        }
        loadStores({ page: page - 1 })
    };

    return {
        loadStores,
        refreshStores,
        nextPage,
        previousPage,
        page,
        remainingPages,
        loading,
        error,
    };
}
