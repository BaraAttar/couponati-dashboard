"use client";

import { useState } from "react";
import Cookies from "js-cookie";
import { toast } from "sonner";
import { createCategory } from "../services/categoriesService";
import { CategoriesListType, CreateCategoryBody } from "../types/category.types";
import { useCategoriesStore } from "../store/categories-list.store";
import { usePathname } from "next/navigation";
import { getErrorMessage } from "../../shared/error/errorHandler";

export function useCreateCategory() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const { addCategory } = useCategoriesStore();
    const pathname = usePathname();
    const locale = pathname.startsWith("/ar") ? "ar" : "en";

    // Modified to accept onSuccess
    const createCategoryAction = async (body: CreateCategoryBody, onSuccess?: () => void) => {
        try {
            setLoading(true);
            setError("");
            console.log("createCategory:", body);

            const token = Cookies.get("token");
            if (!token) {
                toast.error("Unauthorized");
                return;
            }

            const res = await createCategory(token, body);

            if (res.success) {
                onSuccess?.();

                toast.success("Category created successfully");
                console.log(res.data);

                addCategory({
                    ...res.data,
                    name: res.data.name[locale],
                } as CategoriesListType);
            }
        } catch (error) {
            console.log(error);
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
        createCategoryAction,
    };
}