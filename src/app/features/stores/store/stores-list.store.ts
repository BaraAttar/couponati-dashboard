import { create } from "zustand";
import { StoresListType } from "../types/store.types";

// interface StoresListState {
//     stores: StoresListType[];
//     isFetched: boolean;
//     setStores: (stores: StoresListType[]) => void;
//     clearStores: () => void;
//     setIsFetched: () => void;
// }

// export const useStoresListStore = create<StoresListState>()((set) => ({
//     stores: [],
//     isFetched: false,

//     setStores: (stores) => set({ stores }),
//     clearStores: () => set({ stores: [] }),
//     setIsFetched: () => set({ isFetched: true }),

// }));

interface StoresListState {
    stores: StoresListType[];
    hasInitialLoad: boolean;

    setStores: (data: StoresListType[]) => void;
    addStore: (data: StoresListType) => void;
    updateStore: (id: string, data: Partial<StoresListType>) => void;
    markAsLoaded: () => void;
}

export const useStoresListStore = create<StoresListState>((set) => ({
    stores: [],
    hasInitialLoad: false,

    setStores: (data) => set({ stores: data }),
    // ✅ إضافة متجر جديد للقائمة
    addStore: (data) =>
        set((state) => ({
            stores: [...state.stores, data],
        })),

    // ✅ تحديث متجر موجود في القائمة
    updateStore: (id, data) =>
        set((state) => ({
            stores: state.stores.map((store) =>
                store._id === id ? { ...store, ...data } : store
            ),
        })),
    markAsLoaded: () => set({ hasInitialLoad: true }),
}));
