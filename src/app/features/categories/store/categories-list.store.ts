import { createListStore } from "../../shared/store/useListStore";
import { CategoriesListType } from "../types/category.types";

const useCategoriesListStoreOriginal = createListStore<CategoriesListType>();

export function useCategoriesStore() {
    const category = useCategoriesListStoreOriginal()

    return {
        categories: category.items,
        setCategories: category.setItems,
        addCategory: category.addItem,
        updateCategory: category.updateItem,
        deleteCategory: category.deleteItem,
        markAsLoaded: category.markAsLoaded,
        hasInitialLoad: category.hasInitialLoad,
    }

}