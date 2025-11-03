import { create } from "zustand";
import { CategoriesListType } from "../types/category.types";


interface CategoriesListState {
    categories: CategoriesListType[];
    hasInitialLoad: boolean;

    setCategories: (data: CategoriesListType[]) => void;
    addCategory: (data: CategoriesListType) => void;
    markAsLoaded: () => void;
}

export const useCategoriesListStore = create<CategoriesListState>((set) => ({
    categories: [],
    hasInitialLoad: false,

    setCategories: (data) => set({ categories: data }),
    addCategory: (data) =>
        set((state) => ({
            categories: [...state.categories, data],
        })),
    markAsLoaded: () => set({ hasInitialLoad: true }),
}));
