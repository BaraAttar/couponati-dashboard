"use client";

import { useState } from "react";
import Cookies from "js-cookie";
import { toast } from "sonner";
import { AxiosError } from "axios";
import { updateCategory } from "../services/categoriesService";
import { UpdateCategoryBody } from "../types/category.types";
import { useCategoriesListStore } from "../store/categories-list.store";
import { usePathname } from "next/navigation";

export function useUpdateCategory() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const updateCategoryInList = useCategoriesListStore(state => state.updateCategory);  // ✅ إضافة
    const pathname = usePathname();
    const locale = pathname.startsWith("/ar") ? "ar" : "en";

    const updateCategoryAction = async (body: UpdateCategoryBody) => {
        try {
            setLoading(true);
            setError("");
            console.log(body);

            const token = Cookies.get("token");
            if (!token) {
                toast.error("Unauthorized");
                return;
            }

            const res = await updateCategory(body, token);

            if (res.success) {
                toast.success("Category updated successfully");
                console.log(res.data);
                // ✅ تحديث الفئة في القائمة
                updateCategoryInList(body.id, {
                    name: body.name?.[locale],
                    active: body.active,
                    order: body.order,
                    icon: body.icon || undefined,
                });
            }
        } catch (err) {
            if (err instanceof AxiosError) {
                const msg = err.response?.data?.message ?? "Server error";
                setError(msg);
                toast.error(msg);
            } else {
                setError("Unexpected error");
                toast.error("Unexpected error");
            }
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
