import { useState } from "react";
import { getStores } from "../services/storesService";
import { useStoresListStore } from "../store/useStoresStore";

export function useSearchStores() {
    const { setStores } = useStoresListStore();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const searchStores = async (name: string) => {

        try {
            console.log("searhStores");
            setLoading(true);
            setError("");

            const res = await getStores(name);

            if (res.success) {
                setStores(res.data);
            }

        } catch (err) {
            console.log(err);
            setError("Unexpected error");
        } finally {
            setLoading(false);
        }
    };

    return {
        loading,
        error,
        searchStores,
    };
}
