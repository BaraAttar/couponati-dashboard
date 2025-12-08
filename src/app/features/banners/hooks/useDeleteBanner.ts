import { useState } from 'react';
import Cookies from "js-cookie";
import { toast } from 'sonner';
import { getErrorMessage } from '../../shared/error/errorHandler';
import { useBannersStore } from '../store/banners-list.store';
import { deleteBanner } from '../services/bannersService';

export function useDeleteBanner() {
    const [deletingBannerId, setDeletingBannerId] = useState<string>('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const { deleteBanner: deleteBannerFromList } = useBannersStore();

    const deleteBannerAction = async (id: string) => {
        try {
            setDeletingBannerId(id);
            setLoading(true);
            setError('');

            const token = Cookies.get("token");
            if (!token) {
                toast.error("Unauthorized");
                return;
            }

            const res = await deleteBanner(token, id);

            if (res.success) {
                deleteBannerFromList(id);
                toast.success(res.message || "Banner deleted successfully");
            }
        } catch (error) {
            const msg = getErrorMessage(error);
            setError(msg);
            toast.error(msg);
        } finally {
            setDeletingBannerId('');
            setLoading(false);
        }
    };

    return {
        deletingBannerId,
        loading,
        error,
        deleteBannerAction
    };
}