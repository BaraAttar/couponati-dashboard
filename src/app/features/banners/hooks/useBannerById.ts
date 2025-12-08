import { useState, useEffect } from "react";
import { toast } from "sonner";
import { getBannerById } from "../services/bannersService";
import { BannerType } from "../types/banner.types";
import { getErrorMessage } from "../../shared/error/errorHandler";

export function useBannerById(id: string | null) {
    const [banner, setBanner] = useState<BannerType | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        if (!id) return;

        let cancelled = false;

        const fetch = async () => {
            try {
                setLoading(true);
                setError("");
                const res = await getBannerById(id);
                if (!cancelled && res.success) {
                    setBanner(res.data);
                }
            } catch (err) {
                if (cancelled) return;
                const msg = getErrorMessage(err);
                setError(msg);
                toast.error(msg);
            } finally {
                if (!cancelled) setLoading(false);
            }
        };

        fetch();
        return () => { cancelled = true; };
    }, [id]);

    return { banner, loading, error };
}