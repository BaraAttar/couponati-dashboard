"use client";

import { useState } from 'react';
import { toast } from 'sonner';
import { getErrorMessage } from '../../shared/error/errorHandler';
import { useCategoriesStore } from '../store/categories-list.store';
import { deleteCategory } from '../services/categoriesService';

export function useDeleteCategory() {
    const [deletingCategoryId, setDeletingCategoryId] = useState<string>('');

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const { deleteCategory: deleteCategoryFromList } = useCategoriesStore();

    const deleteCategoryAction = async (id: string) => {
        try {
            setDeletingCategoryId(id);
            setLoading(true);
            setError('');

            const res = await deleteCategory(id);

            if (res.success) {
                deleteCategoryFromList(id);
                toast.success(res.message || "Category deleted successfully");
            }
        } catch (error) {
            const msg = getErrorMessage(error);
            setError(msg);
            toast.error(msg);
        } finally {
            setDeletingCategoryId('');
            setLoading(false);
        }
    };

    return {
        deletingCategoryId,
        loading,
        error,
        deleteCategoryAction
    };
}