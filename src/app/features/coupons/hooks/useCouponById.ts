import { useState, useCallback } from "react";
import { getCouponById } from "../services/couponsService";
import { CouponDetailsType } from "../types/coupon.types";
import { toast } from "sonner";
import { getErrorMessage } from "../../shared/error/errorHandler";

// غيرنا الاسم ليكون متسقاً مع النمط الجديد (اختياري، يمكنك إبقاؤه useCouponById)
export function useCouponDetailsController() {
    const [coupon, setCoupon] = useState<CouponDetailsType | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const loadCoupon = useCallback(async (id: string) => {
        if (!id) return;

        try {
            setLoading(true);
            setError("");
            setCoupon(null); // تصفير البيانات القديمة لضمان عدم عرض بيانات متداخلة

            const res = await getCouponById(id);

            if (res.success) {
                setCoupon(res.data);
                console.log(res);
            }
        } catch (err) {
            const msg = getErrorMessage(err);
            setError(msg);
            toast.error(msg);
        } finally {
            setLoading(false);
        }
    }, []);

    return {
        coupon,
        loading,
        error,
        loadCoupon,
    };
}