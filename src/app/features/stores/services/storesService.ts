import { ApiResponse, StoreDetailsResponse, StoreFormData, StoresListResponse, StoreType, UpdateStoreBody } from "../types/store.types";
import { getRequest, getByIdRequest, postRequest, putRequest, deleteRequest } from "../../shared/services/useCrudService";

export function getStores(params?: { name?: string; status?: string; page?: number, limit?: number }) {
    return getRequest<StoresListResponse>("store", params);
}

export function getStoreById(id: string) {
    return getByIdRequest<StoreDetailsResponse>("store", id);
}

export function createStore(body: StoreFormData) {
    return postRequest<StoreFormData, ApiResponse<StoreType>>("store", body);
}

export function updateStore(body: UpdateStoreBody) {
    return putRequest<UpdateStoreBody, ApiResponse<StoreType>>("store", body);
}

export function deleteStore(id: string) {
    return deleteRequest<ApiResponse<void>>("store", id);
}