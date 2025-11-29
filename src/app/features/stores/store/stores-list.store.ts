import { create } from "zustand";
import { StoresListType } from "../types/store.types";

interface StoresListState {
    stores: StoresListType[];
    hasInitialLoad: boolean;

    // pagination
    page: number;
    totalCount: number;
    remainingPages: number;

    setStores: (data: StoresListType[]) => void;
    addStore: (data: StoresListType) => void;
    updateStore: (id: string, data: Partial<StoresListType>) => void;
    deleteStore: (id: string) => void;
    markAsLoaded: () => void;

    setPage: (page: number) => void;
    setTotalCount: (total: number) => void;
    setRemainingPages: (remainingPages: number) => void;
}

export const useStoresListStore = create<StoresListState>((set) => ({
    stores: [],
    hasInitialLoad: false,
    page: 1,
    limit: 10,
    totalCount: 0,
    remainingPages: 0,

    setStores: (data) => set({ stores: data }),
    addStore: (data) => set((state) => ({ stores: [...state.stores, data] })),
    updateStore: (id, data) =>
        set((state) => ({
            stores: state.stores.map((store) =>
                store._id === id ? { ...store, ...data } : store
            ),
        })),
    deleteStore: (id) =>
        set((state) => ({
            stores: state.stores.filter((store) => store._id !== id),
            totalCount: state.totalCount - 1,
        })),
    markAsLoaded: () => set({ hasInitialLoad: true }),

    setPage: (page) => set({ page }),
    setTotalCount: (total) => set({ totalCount: total }),
    setRemainingPages: (remainingPages) => set({ remainingPages }),
}));