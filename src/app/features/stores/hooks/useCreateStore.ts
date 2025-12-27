import { useState } from "react";
import { createStore } from "../services/storesService";
import { StoreFormData } from "../types/store.types";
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

            const res = await createStore(body);

            if (res.success) {
                onSuccess?.();
                console.log(res.data);
                toast.success("Store created successfully");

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