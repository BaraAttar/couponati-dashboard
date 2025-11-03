"use client";

import { useState } from "react";
import Cookies from "js-cookie";
import { toast } from "sonner";
import { AxiosError } from "axios";
import { postCategory } from "../services/categoriesService";
import { CategoriesListType, CreateCategoryBody } from "../types/category.types";
import { useCategoriesListStore } from "../store/categories-list.store";
import { usePathname } from "next/navigation";

export function useCreateCategory() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const addCategory = useCategoriesListStore(state => state.addCategory);
    const pathname = usePathname();
    const locale = pathname.startsWith("/ar") ? "ar" : "en";

    const createCategory = async (body: CreateCategoryBody) => {
        try {
            setLoading(true);
            setError("");
            console.log("createCategory:", body);

            const token = Cookies.get("token");
            if (!token) {
                toast.error("Unauthorized");
                return;
            }

            const res = await postCategory(body, token);

            if (res.success) {
                toast.success("Category created successfully");
                console.log(res.data);

                addCategory({
                    ...res.data,
                    name: res.data.name[locale],
                } as CategoriesListType);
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

            throw err;
        } finally {
            setLoading(false);
        }
    };

    return {
        loading,
        error,
        createCategory,
    };
}
