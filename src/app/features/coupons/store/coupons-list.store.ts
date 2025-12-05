import { createListStore } from "../../shared/store/useListStore";
import { CouponsListType } from "../types/coupon.types";

// The original store
const useCouponsListStoreOriginal = createListStore<CouponsListType>();

// Custom hook with clear names
export function useCouponsStore() {
    const store = useCouponsListStoreOriginal();
    return {
        coupons: store.items,
        setCoupons: store.setItems,
        addCoupon: store.addItem,
        updateCoupon: store.updateItem,
        deleteCoupon: store.deleteItem,
        markAsLoaded: store.markAsLoaded,
        hasInitialLoad: store.hasInitialLoad,
    };
}