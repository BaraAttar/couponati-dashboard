import { toast } from 'sonner';
import { useStoresListStore } from '../store/stores-list.store';
import { deleteStore } from '../services/storesService';
import { useState } from 'react';
import { getErrorMessage } from '../../shared/error/errorHandler';

export function useDeleteStore() {
    const [deletingStoreId, setDeletingStoreId] = useState<string>('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const deleteStoreInList = useStoresListStore(state => state.deleteStore);

    const deleteStoreAction = async (id: string) => {
        try {
            setDeletingStoreId(id)
            setLoading(true)
            setError('')
            console.log(`deleting store: ${id}`);

            const res = await deleteStore(id);
            if (res.success) {
                deleteStoreInList(id)
                toast.success(res.message)
            }
        } catch (error) {
            const msg = getErrorMessage(error);
            setError(msg);
            toast.error(msg);
        } finally {
            setDeletingStoreId('');
            setLoading(false);
        }
    }
    return {
        deletingStoreId,
        loading,
        error,
        deleteStoreAction
    };
}
