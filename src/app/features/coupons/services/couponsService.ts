import { CouponsListResponse, CreateCouponBody, CouponDetailsResponse, UpdateCouponBody, ApiResponse } from "../types/coupon.types";
import { getByIdRequest, postRequest, putRequest, deleteRequest } from "../../shared/services/useCrudService";

export function getCouponsByStoreId(id: string) {
    return getByIdRequest<CouponsListResponse>("coupon/store", id);
}

export function getCouponById(id: string) {
    return getByIdRequest<CouponDetailsResponse>("coupon", id);
}

export function createCoupon(body: CreateCouponBody) {
    return postRequest<CreateCouponBody, CouponDetailsResponse>("coupon", body);
}

export function updateCoupon(body: UpdateCouponBody & { id: string }) {
    return putRequest<UpdateCouponBody & { id: string }, CouponDetailsResponse>("coupon", body);
}

export function deleteCoupon(id: string) {
    return deleteRequest<ApiResponse<void>>("coupon", id);
}