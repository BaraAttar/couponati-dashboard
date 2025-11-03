"use client"
import { useCategoryFormStore } from "../store/category-form.store";
import CreateCategoryForm from "./CreateCategoryForm";
import { EmptyPlaceholder } from "./EmptyPlaceholder"

export function CategoriesFormWrapper() {
    const { isEmpty } = useCategoryFormStore();

    if (isEmpty) return <EmptyPlaceholder />
    return <CreateCategoryForm />

}
