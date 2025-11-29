import { createListStore } from "../../shared/store/useListStore";
import { CouponsListType } from "../types/coupon.types";

export const useCouponsListStore = createListStore<CouponsListType>();

