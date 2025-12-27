import { useCallback, useEffect } from "react";
import { toast } from "sonner";
import { getErrorMessage } from "../../shared/error/errorHandler";
import { getTopCouponsRequest } from "../services/dashboardService";
import { useTopCouponsStore } from "../store/top-coupons.store";
import { TopCouponsFilter } from "../types/dashboard.types";

export function useTopCouponsController() {
    const {
        coupons,
        filter,
        loading,
        error,
        setCoupons,
        setLoading,
        setError,
        setFilter
    } = useTopCouponsStore();

    const loadTopCoupons = useCallback(async (selectedFilter: TopCouponsFilter) => {
        try {
            setLoading(true);
            setError(null);

            let year: string | undefined;
            let month: string | undefined;
            const now = new Date();

            // منطق تحديد التواريخ بناءً على الفلتر
            if (selectedFilter === 'current_month') {
                year = now.getFullYear().toString();
                month = (now.getMonth() + 1).toString();
            } else if (selectedFilter === 'last_month') {
                const lastMonthDate = new Date(now.getFullYear(), now.getMonth() - 1, 1);
                year = lastMonthDate.getFullYear().toString();
                month = (lastMonthDate.getMonth() + 1).toString();
            }

            const res = await getTopCouponsRequest({ year, month, limit: 5 });

            if (res && res.success) {
                setCoupons(res.data);
            }
        } catch (err) {
            const msg = getErrorMessage(err);
            setError(msg);
            toast.error("Failed to load top coupons");
        } finally {
            setLoading(false);
        }
    }, [setCoupons, setError, setLoading]);

    // عند تغيير الفلتر، نقوم بجلب البيانات
    const handleFilterChange = useCallback((newFilter: TopCouponsFilter) => {
        setFilter(newFilter);
        loadTopCoupons(newFilter);
    }, [setFilter, loadTopCoupons]);

    // التحميل الأولي (اختياري، يمكن وضعه في useEffect داخل المكون أو هنا)
    useEffect(() => {
        // نقوم بالتحميل فقط إذا كانت القائمة فارغة (للاستفادة من الكاش في الستور) أو لفرض التحميل دائماً
        loadTopCoupons(filter);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return {
        coupons,
        loading,
        error,
        filter,
        setFilter: handleFilterChange,
        refresh: () => loadTopCoupons(filter)
    };
}