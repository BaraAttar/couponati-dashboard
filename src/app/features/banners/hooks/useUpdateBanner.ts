import { useState } from "react";
import Cookies from "js-cookie";
import { toast } from "sonner";
import { updateBanner } from "../services/bannersService";
import { UpdateBannerBody } from "../types/banner.types";
import { useBannersStore } from "../store/banners-list.store";
import { getErrorMessage } from "../../shared/error/errorHandler";

export function useUpdateBanner() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const { updateBanner: updateBannerInList } = useBannersStore();

    const updateBannerAction = async (id: string, body: UpdateBannerBody, onSuccess?: () => void) => {
        try {
            setLoading(true);
            setError("");

            const token = Cookies.get("token");
            if (!token) {
                toast.error("Unauthorized");
                return;
            }

            const res = await updateBanner(token, { id, ...body });

            if (res.success) {
                onSuccess?.();
                toast.success("Banner updated successfully");
                updateBannerInList(id, body);
            }
        } catch (error) {
            console.log(error);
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
        updateBannerAction,
    };
}