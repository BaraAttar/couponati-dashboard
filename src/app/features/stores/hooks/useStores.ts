import { useState } from "react";
import { getStores } from "../services/storesService";
import { useStoresListStore } from "../store/useStoresStore";

export function useStores() {
    const { setStores, isFetched, setIsFetched } = useStoresListStore();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const fetchStores = async () => {
        if (isFetched) return;

        try {
            console.log("fetchStores");
            setLoading(true);
            setError("");
            setIsFetched();

            const res = await getStores();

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
        fetchStores,
        loading,
        error,
        isFetched,
    };
}
