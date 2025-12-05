import { useState, useCallback } from "react"; // 1. استيراد useCallback
import { getStores } from "../services/storesService";
import { useStoresListStore } from "../store/stores-list.store";

interface LoadStoresParams {
    name?: string;
    limit?: number;
    page?: number;
    force?: boolean;
}

export function useStoresController() {
    // قمت بجلب القيم التي نحتاجها
    const {
        setStores, hasInitialLoad, markAsLoaded,
        setTotalCount, setRemainingPages, setPage,
        page, remainingPages
    } = useStoresListStore();

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    // 2. تغليف الدالة بـ useCallback
    const loadStores = useCallback(async ({ name, limit = 10, page: paramPage, force = false }: LoadStoresParams = {}) => {

        // ملاحظة: هنا استخدمت المتغيرات من الستور مباشرة، لذا يجب وضعها في الـ dependencies
        if (!force && !name && hasInitialLoad && !paramPage) return;

        try {
            console.log("loadStores");
            setLoading(true);
            setError("");

            if (!name) {
                markAsLoaded();
            }

            // نستخدم paramPage الممرر، وإذا لم يوجد نرسل undefined (لا نعتمد على page الستور هنا لتجنب التعقيد)
            const params = { name, page: paramPage, limit };

            const res = await getStores(params);

            if (res.success) {
                setStores(res.data);
                if (res.pagination) {
                    setPage(res.pagination.page);
                    setTotalCount(res.pagination.totalCount);
                    setRemainingPages(res.pagination.remainingPages);
                }
            }
        } catch (err) {
            console.error(err);
            setError("Unexpected error");
        } finally {
            setLoading(false);
        }
    }, [hasInitialLoad, markAsLoaded, setStores, setPage, setTotalCount, setRemainingPages]);
    // ^^^ هذه المصفوفة مهمة جداً: الدالة لن يعاد إنشاؤها إلا إذا تغيرت هذه القيم

    // 3. تغليف باقي الدوال المساعدة
    const refreshStores = useCallback(() => {
        loadStores({ force: true });
    }, [loadStores]);

    const nextPage = useCallback(() => {
        if (remainingPages <= 0) return;
        loadStores({ page: page + 1 });
    }, [loadStores, page, remainingPages]);

    const previousPage = useCallback(() => {
        if (page === 1) return;
        loadStores({ page: page - 1 });
    }, [loadStores, page]);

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