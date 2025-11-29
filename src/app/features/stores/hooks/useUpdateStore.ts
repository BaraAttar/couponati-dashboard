"use client";

import { useState } from "react";
import Cookies from "js-cookie";
import { toast } from "sonner";
import { updateStore } from "../services/storesService";
import { UpdateStoreBody } from "../types/store.types";
import { useStoresListStore } from "../store/stores-list.store";
import { usePathname } from "next/navigation";
import { getErrorMessage } from "../../shared/error/errorHandler";

export function useUpdateStore() {
    const [success, setSuccess] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const updateStoreInList = useStoresListStore(state => state.updateStore);
    const pathname = usePathname();
    const locale = pathname.startsWith("/ar") ? "ar" : "en";

    const updateStoreAction = async (body: UpdateStoreBody, onSuccess?: () => void) => {
        try {
            setSuccess(false)
            setLoading(true);
            setError("");
            console.log(body);

            const token = Cookies.get("token");
            if (!token) {
                toast.error("Unauthorized");
                return;
            }

            const res = await updateStore(token, body);

            if (res.success) {
                onSuccess?.();
                setSuccess(true)
                toast.success("Store updated successfully");
                console.log(res.data);
                // ✅ تحديث المتجر في القائمة
                updateStoreInList(body.id, {
                    name: body.name?.[locale],
                    description: body.description?.[locale],
                    active: body.active,
                    icon: body.icon || undefined,
                    banner: body.banner || undefined,
                    link: body.link || undefined,
                });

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
        success,
        loading,
        error,
        updateStoreAction,
    };
}
