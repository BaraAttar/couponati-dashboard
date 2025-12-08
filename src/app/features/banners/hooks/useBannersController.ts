import { useCallback, useState } from "react";
import { getBanners } from "../services/bannersService";
import { useBannersStore } from "../store/banners-list.store";
import { toast } from "sonner";
import { getErrorMessage } from "../../shared/error/errorHandler";

export function useBannersController() {
    const { setBanners, hasInitialLoad, markAsLoaded } = useBannersStore();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const loadBanners = useCallback(async (force = false) => {
        if (!force && hasInitialLoad) return;

        try {
            setLoading(true);
            setError("");

            const res = await getBanners();

            if (res.success) {
                setBanners(res.data);
                if (!hasInitialLoad) markAsLoaded();
            }
        } catch (err) {
            const msg = getErrorMessage(err);
            setError(msg);
            toast.error(msg);
        } finally {
            setLoading(false);
        }
    }, [hasInitialLoad, setBanners, markAsLoaded]);

    const refreshBanners = useCallback(() => loadBanners(true), [loadBanners]);

    return { loadBanners, refreshBanners, loading, error }
}