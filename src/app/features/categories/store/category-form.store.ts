import { create } from "zustand";

interface CategoryFormState {
    isEmpty: boolean;
    setIsEmpty: (val: boolean) => void;
}

export const useCategoryFormStore = create<CategoryFormState>()((set) => ({
    isEmpty: true,
    setIsEmpty: (val) => set({ isEmpty: val }),
}));
