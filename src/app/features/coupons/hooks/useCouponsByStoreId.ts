import { useCallback, useState } from "react";
import { getCouponsByStoreId } from "../services/couponsService";
import { useCouponsStore } from "../store/coupons-list.store";
import { toast } from "sonner";
import { getErrorMessage } from "../../shared/error/errorHandler";


export function useCouponsByStoreId() {
    const { coupons, setCoupons } = useCouponsStore();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const loadCoupons = useCallback(async (id: string) => {
        if (!id) return;

        try {
            setLoading(true);
            setError("");
            setCoupons([]);

            const res = await getCouponsByStoreId(id);

            if (res.success) {
                setCoupons(res.data);
                console.log(res);
            }
        } catch (err) {
            const msg = getErrorMessage(err);
            setError(msg);
            toast.error(msg);
        } finally {
            setLoading(false);
        }
    }, [setCoupons]);

    return {
        coupons,
        loading,
        error,
        loadCoupons
    };
}
