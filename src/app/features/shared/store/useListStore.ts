import { create } from "zustand";

export interface ListStoreState<T> {
    items: T[];
    hasInitialLoad: boolean;

    setItems: (data: T[]) => void;
    addItem: (data: T) => void;
    updateItem: (id: string, data: Partial<T>) => void;
    deleteItem: (id: string) => void;
    markAsLoaded: () => void;
}

export function createListStore<T extends { _id: string }>() {
    return create<ListStoreState<T>>((set) => ({
        items: [],
        hasInitialLoad: false,

        setItems: (data) => set({ items: data }),

        addItem: (data) => set((state) => ({ items: [...state.items, data] })),

        updateItem: (id, data) =>
            set((state) => ({
                items: state.items.map((item) => (item._id === id ? { ...item, ...data } : item)),
            })),

        deleteItem: (id) =>
            set((state) => ({ items: state.items.filter((item) => item._id !== id) })),

        markAsLoaded: () => set({ hasInitialLoad: true }),
    }));
}
