"use client"
import { useCategoryFormStore } from "../../store/category-form.store";
import CreateCategoryForm from "./CreateCategoryForm";
import { EmptyPlaceholder } from "./EmptyPlaceholder"
import UpdateCategoryForm from "./UpdateCategoryForm";

export function CategoriesFormWrapper() {
    const { categoryId, mode } = useCategoryFormStore();

    if (mode === "empty") return <EmptyPlaceholder />
    if (mode === "create") return <CreateCategoryForm />
    if (mode === "update") return <UpdateCategoryForm categoryId={categoryId!} /> //TODO:

    return null;
}
