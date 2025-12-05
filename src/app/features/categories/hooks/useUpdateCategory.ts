"use client";

import { useState } from "react";
import Cookies from "js-cookie";
import { toast } from "sonner";
import { updateCategory } from "../services/categoriesService";
import { UpdateCategoryBody } from "../types/category.types";
import { useCategoriesStore } from "../store/categories-list.store";
import { usePathname } from "next/navigation";
import { getErrorMessage } from "../../shared/error/errorHandler";

export function useUpdateCategory() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const { updateCategory: updateCategoryInList } = useCategoriesStore();
    const pathname = usePathname();
    const locale = pathname.startsWith("/ar") ? "ar" : "en";

    const updateCategoryAction = async (body: UpdateCategoryBody, onSuccess?: () => void) => {
        try {
            setLoading(true);
            setError("");
            console.log(body);

            const token = Cookies.get("token");
            if (!token) {
                toast.error("Unauthorized");
                return;
            }

            const res = await updateCategory(token, body);

            if (res.success) {
                onSuccess?.();
                toast.success("Category updated successfully");
                updateCategoryInList(body.id, {
                    name: body.name?.[locale],
                    active: body.active,
                    order: body.order,
                    icon: body.icon || undefined,
                });
            }
        } catch (error) {
            const msg = getErrorMessage(error);
            setError(msg);
            toast.error(msg);
        } finally {
            setLoading(false);
        }
    };

    return {
        loading,
        error,
        updateCategoryAction,
    };
}