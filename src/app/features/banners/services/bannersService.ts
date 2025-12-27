import { ApiResponse, BannerType, BannersDetailsResponse, BannersListResponse, CreateBannerBody, UpdateBannerBody } from "../types/banner.types";
import { deleteRequest, getByIdRequest, getRequest, postRequest, putRequest } from "../../shared/services/useCrudService";

export function getBanners(params?: { name?: string; active?: boolean; page?: number, limit?: number }) {
    return getRequest<BannersListResponse>("banner", params);
}

export function getBannerById(id: string) {
    return getByIdRequest<BannersDetailsResponse>("banner", id);
}

export function createBanner(body: CreateBannerBody) {
    return postRequest<CreateBannerBody, ApiResponse<BannerType>>("banner", body);
}

export function updateBanner(body: UpdateBannerBody & { id: string }) {
    return putRequest<UpdateBannerBody & { id: string }, ApiResponse<BannerType>>("banner", body);
}

export function deleteBanner(id: string) {
    return deleteRequest<ApiResponse<void>>("banner", id);
}