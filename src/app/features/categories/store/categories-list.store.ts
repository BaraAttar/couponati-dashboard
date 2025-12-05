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

// import { create } from "zustand";
// import { CategoriesListType } from "../types/category.types";


// interface CategoriesListState {
//     categories: CategoriesListType[];
//     hasInitialLoad: boolean;

//     setCategories: (data: CategoriesListType[]) => void;
//     addCategory: (data: CategoriesListType) => void;
//     updateCategory: (id: string, data: Partial<CategoriesListType>) => void;  // ✅ إضافة

//     markAsLoaded: () => void;
// }

// export const useCategoriesListStore = create<CategoriesListState>((set) => ({
//     categories: [],
//     hasInitialLoad: false,

//     setCategories: (data) => set({ categories: data }),

//     addCategory: (data) =>
//         set((state) => ({
//             categories: [...state.categories, data],
//         })),

//     updateCategory: (id, data) =>
//         set((state) => ({
//             categories: state.categories.map((cat) =>
//                 cat._id === id ? { ...cat, ...data } : cat
//             ),
//         })),

//     markAsLoaded: () => set({ hasInitialLoad: true }),
// }));
