import { ApiResponse, StoreDetailsResponse, StoreFormData, StoresListResponse, StoreType, UpdateStoreBody } from "../types/store.types";
import { getRequest, getByIdRequest, postRequest, putRequest, deleteRequest } from "../../shared/services/useCrudService";

export function getStores(params?: { name?: string; status?: string; page?: number, limit?: number }) {
    return getRequest<StoresListResponse>("store", params);
}

export function getStoreById(id: string) {
    return getByIdRequest<StoreDetailsResponse>("store", id);
}

export function createStore(token: string, body: StoreFormData) {
    return postRequest<StoreFormData, ApiResponse<StoreType>>("store", token, body);
}

export function updateStore(token: string, body: UpdateStoreBody) {
    return putRequest<UpdateStoreBody, ApiResponse<StoreType>>("store", token, body);
}

// TODO: delete function
export function deleteStore(token: string, id: string) {
    return deleteRequest<ApiResponse<void>>("store", token, id);
}