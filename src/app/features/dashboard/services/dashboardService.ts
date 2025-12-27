import { getRequest } from "../../shared/services/useCrudService";
import { DashboardResponse, TopCouponsResponse } from "../types/dashboard.types";

export function getDashboardStats() {
    return getRequest<DashboardResponse>("admin/report/dashboard");
}

export function getTopCouponsRequest(params?: { year?: string; month?: string; limit?: number }) {
    return getRequest<TopCouponsResponse>("admin/report/dashboard/top-coupons", params);
}