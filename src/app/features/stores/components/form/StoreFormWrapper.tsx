"use client";

import { useStoreFormStore } from "../../store/store-form.store";
import CreateStoreForm from "./CreateStoreForm";
import UpdateStoreForm from "./UpdateStoreForm";
import { EmptyPlaceholder } from "./EmptyPlaceholder";

export function StoreFormWrapper() {
    const { mode, storeId } = useStoreFormStore();

    if (mode === "empty") return <EmptyPlaceholder />;
    if (mode === "create") return <CreateStoreForm />;
    if (mode === "update") return <UpdateStoreForm storeId={storeId!} />;

    return null;
}
