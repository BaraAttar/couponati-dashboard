import { CouponsListResponse, CreateCouponBody, CouponDetailsResponse, UpdateCouponBody, ApiResponse } from "../types/coupon.types";
import { getByIdRequest, postRequest, putRequest, deleteRequest } from "../../shared/services/useCrudService";

export function getCouponsByStoreId(id: string) {
    return getByIdRequest<CouponsListResponse>("coupon/store", id);
}

export function getCouponById(id: string) {
    return getByIdRequest<CouponDetailsResponse>("coupon", id);
}

export function createCoupon(token: string, body: CreateCouponBody) {
    return postRequest<CreateCouponBody, CouponDetailsResponse>("coupon", token, body);
}

export function updateCoupon(body: UpdateCouponBody & { id: string }, token: string) {
    return putRequest<UpdateCouponBody & { id: string }, CouponDetailsResponse>("coupon", token, body);
}

export function deleteCoupon(token: string, id: string) {
    return deleteRequest<ApiResponse<void>>("coupon", token, id);
}