import { useState } from "react";
// import { useStoresListStore } from "../store/useStoresListStore";
import { postStore } from "../services/storesService";
// import { StoreFormData, StoresListType, StoreType } from "../types/store.types";
import { StoreFormData } from "../types/store.types";
import { AxiosError } from "axios";
import Cookies from "js-cookie";
import { toast } from "sonner";
import { usePathname } from "next/navigation";  // ✅ إضافة
import { useStoresListStore } from "../store/stores-list.store";

// دالة مساعدة لتحويل StoreType إلى StoresListType
// function convertToListType(store: StoreType, locale: 'ar' | 'en' = 'en'): StoresListType {
//     return {
//         ...store,
//         name: store.name[locale],
//         description: store.description?.[locale]
//     };
// }

export function useCreateStore() {
    // const { stores, setStores } = useStoresListStore();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const addStore = useStoresListStore(state => state.addStore);  // ✅ إضافة
    const pathname = usePathname();  // ✅ إضافة
    const locale = pathname.startsWith("/ar") ? "ar" : "en";  // ✅ إضافة

    const createStore = async (body: StoreFormData) => {
        try {
            setLoading(true);
            setError("");
            console.log("createStore:", body);
            const cookie = Cookies.get("token");
            if (cookie === undefined) {
                console.log("no token");
                return;
            }

            const res = await postStore(body, cookie);

            if (res.success) {
                console.log(res.data);
                toast.success("Store created successfully");

                // ✅ إضافة المتجر الجديد للقائمة
                addStore({
                    ...res.data,
                    name: res.data.name[locale],
                    description: res.data.description?.[locale],
                });
            }
        } catch (err) {
            if (err instanceof AxiosError) {
                const msg = err.response?.data?.message ?? "Server error";
                console.log(msg);
                setError(msg);
                toast.error(msg)
            } else {
                setError("Unexpected error");
            }
            throw err;
        } finally {
            setLoading(false);
        }
    };

    return {
        loading,
        error,
        createStore,
    };
}