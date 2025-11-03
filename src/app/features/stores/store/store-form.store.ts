import { create } from "zustand";


type StoreFormMode = "empty" | "create" | "update";

interface StoreFormState {
    mode: StoreFormMode;
    storeId: string | null;

    setEmpty: () => void;
    setCreate: () => void;
    setUpdate: (storeId: string) => void;
}

export const useStoreFormStore = create<StoreFormState>()((set) => ({
    mode: "empty",
    storeId: null,
    storeBody: null,

    setEmpty: () => set({ mode: "empty", storeId: null }),
    setCreate: () => set({ mode: "create", storeId: null }),
    setUpdate: (storeId) => set({ mode: "update", storeId }),
}));
