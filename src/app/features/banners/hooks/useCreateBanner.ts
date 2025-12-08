import { useState } from "react";
import Cookies from "js-cookie";
import { toast } from "sonner";
import { createBanner } from "../services/bannersService";
import { CreateBannerBody } from "../types/banner.types";
import { useBannersStore } from "../store/banners-list.store";
import { getErrorMessage } from "../../shared/error/errorHandler";

export function useCreateBanner() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const { addBanner } = useBannersStore();

    const createBannerAction = async (body: CreateBannerBody, onSuccess?: () => void) => {
        try {
            setLoading(true);
            setError("");

            const token = Cookies.get("token");
            if (!token) {
                toast.error("Unauthorized");
                return;
            }

            const res = await createBanner(token, body);

            if (res.success) {
                onSuccess?.();
                toast.success("Banner created successfully");
                addBanner(res.data);
            }
        } catch (error) {
            const msg = getErrorMessage(error);
            setError(msg);
            toast.error(msg);
        } finally {
            setLoading(false);
        }
    };

    return {
        loading,
        error,
        createBannerAction,
    };
}