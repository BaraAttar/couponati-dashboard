import { useState } from "react";
import { createStore } from "../services/storesService";
import { StoreFormData } from "../types/store.types";
import Cookies from "js-cookie";
import { toast } from "sonner";
import { usePathname } from "next/navigation";
import { useStoresListStore } from "../store/stores-list.store";
import { getErrorMessage } from "../../shared/error/errorHandler";

export function useCreateStore() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const addStore = useStoresListStore(state => state.addStore);
    const pathname = usePathname();
    const locale = pathname.startsWith("/ar") ? "ar" : "en";

    const handleCreateStore = async (body: StoreFormData, onSuccess?: () => void) => {
        try {
            setLoading(true);
            setError("");
            console.log("createStore:", body);
            const token = Cookies.get("token");
            if (token === undefined) {
                console.log("no token");
                return;
            }

            const res = await createStore(token, body);

            if (res.success) {
                onSuccess?.();
                console.log(res.data);
                toast.success("Store created successfully");

                // ✅ إضافة المتجر الجديد للقائمة
                addStore({
                    ...res.data,
                    name: res.data.name[locale],
                    description: res.data.description?.[locale],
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
        loading,
        error,
        handleCreateStore,
    };
}