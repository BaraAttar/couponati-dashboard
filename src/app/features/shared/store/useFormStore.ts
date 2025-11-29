// app/features/shared/store/useFormStore.ts
import { create } from "zustand";

export type FormMode = "empty" | "create" | "update";

export interface FormStoreState<TId = string> {
    mode: FormMode;
    id: TId | null;

    setEmpty: () => void;
    setCreate: () => void;
    setUpdate: (id: TId) => void;
}

export function createFormStore<TId = string>() {
    return create<FormStoreState<TId>>((set) => ({
        mode: "empty",
        id: null,

        setEmpty: () => set({ mode: "empty", id: null }),
        setCreate: () => set({ mode: "create", id: null }),
        setUpdate: (id: TId) => set({ mode: "update", id }),
    }));
}
