import { useEffect, useCallback } from "react";
import { useDashboardStore } from "../store/dashboard.store";
import { getDashboardStats } from "../services/dashboardService";
import { toast } from "sonner";
import { getErrorMessage } from "../../shared/error/errorHandler";

export function useDashboardController() {
    const { data, isLoading, error, setData, setLoading, setError } = useDashboardStore();

    const loadStats = useCallback(async () => {
        if (data) return;

        try {
            setLoading(true);
            setError(null);

            const response = await getDashboardStats();

            if (response.success) {
                setData(response.data);
                console.log(response);
            }
        } catch (err) {
            const msg = getErrorMessage(err);
            setError(msg);
            toast.error("Failed to load dashboard stats");
        } finally {
            setLoading(false);
        }
    }, [data, setData, setLoading, setError]);

    // تحميل البيانات عند فتح الصفحة
    useEffect(() => {
        loadStats();
    }, [loadStats]);

    return {
        stats: data?.kpi,
        chartData: data?.chart || [],
        isLoading,
        error,
        refresh: loadStats
    };
}