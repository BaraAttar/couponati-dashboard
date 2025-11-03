import { create } from "zustand";

type CategoryFormMode = "empty" | "create" | "update";


interface CategoryFormState {
    mode: CategoryFormMode;
    categoryId: string | null;

    setEmpty: () => void;
    setCreate: () => void;
    setUpdate: (storeId: string) => void;
}

export const useCategoryFormStore = create<CategoryFormState>()((set) => ({
    mode: "empty",
    categoryId: null,


    setEmpty: () => set({ mode: "empty", categoryId: null }),
    setCreate: () => set({ mode: "create", categoryId: null }),
    setUpdate: (categoryId) => set({ mode: "update", categoryId }),
}));
