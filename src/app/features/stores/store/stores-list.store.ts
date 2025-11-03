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
    markAsLoaded: () => void;
}

export const useStoresListStore = create<StoresListState>((set) => ({
    stores: [],
    hasInitialLoad: false,

    setStores: (data) => set({ stores: data }),
    markAsLoaded: () => set({ hasInitialLoad: true }),
}));
