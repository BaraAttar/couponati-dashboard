import { create } from "zustand";
import { TopCouponItem, TopCouponsFilter } from "../types/dashboard.types";

interface TopCouponsState {
    coupons: TopCouponItem[];
    filter: TopCouponsFilter;
    loading: boolean;
    error: string | null;

    setCoupons: (data: TopCouponItem[]) => void;
    setFilter: (filter: TopCouponsFilter) => void;
    setLoading: (loading: boolean) => void;
    setError: (error: string | null) => void;
}

export const useTopCouponsStore = create<TopCouponsState>((set) => ({
    coupons: [],
    filter: 'all',
    loading: false,
    error: null,

    setCoupons: (coupons) => set({ coupons }),
    setFilter: (filter) => set({ filter }),
    setLoading: (loading) => set({ loading }),
    setError: (error) => set({ error }),
}));