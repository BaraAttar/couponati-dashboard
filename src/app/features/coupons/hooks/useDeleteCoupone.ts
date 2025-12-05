import { useState } from 'react';
import Cookies from "js-cookie";
import { toast } from 'sonner';
import { useCouponsStore } from '../store/coupons-list.store';
import { deleteCoupon } from '../services/couponsService';
import { getErrorMessage } from '../../shared/error/errorHandler';

export function useDeleteCoupon() {
    // حالة لتتبع الكوبون الذي يتم حذفه حالياً (لإظهار اللودر على الزر المحدد)
    const [deletingCouponId, setDeletingCouponId] = useState<string>('');

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    // دالة الحذف من الـ Store المحلي (لتحديث الواجهة فوراً)
    // const deleteCouponFromList = useCouponsStore(state => state.deleteCoupon);
    const { deleteCoupon: deleteCouponFromList } = useCouponsStore();


    const deleteCouponAction = async (id: string) => {
        try {
            setDeletingCouponId(id);
            setLoading(true);
            setError('');

            const token = Cookies.get("token");
            if (!token) {
                toast.error("Unauthorized");
                return;
            }

            // استدعاء السيرفس
            const res = await deleteCoupon(token, id);

            if (res.success) {
                // 1. تحديث القائمة فوراً
                deleteCouponFromList(id);
                // 2. رسالة نجاح
                toast.success(res.message || "Coupon deleted successfully");
            }
        } catch (error) {
            const msg = getErrorMessage(error);
            setError(msg);
            toast.error(msg);
        } finally {
            setDeletingCouponId('');
            setLoading(false);
        }
    };

    return {
        deletingCouponId, // نحتاجها عشان نظهر Spinner مكان أيقونة الحذف
        loading,
        error,
        deleteCouponAction
    };
}