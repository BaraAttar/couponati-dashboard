import { useState } from 'react';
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

            const res = await deleteCoupon(id);

            if (res.success) {
                deleteCouponFromList(id);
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
        deletingCouponId,
        loading,
        error,
        deleteCouponAction
    };
}