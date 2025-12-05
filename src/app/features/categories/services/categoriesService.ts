import { CategoryType, ApiResponse, CategoriesDetailsResponse, CategoriesListResponse, CreateCategoryBody, UpdateCategoryBody } from "../types/category.types";
import { deleteRequest, getByIdRequest, getRequest, postRequest, putRequest } from "../../shared/services/useCrudService";

export function getCategories(params?: { name?: string; status?: string; page?: number, limit?: number }) {
    return getRequest<CategoriesListResponse>("category", params);
}

export function getCategoryById(id: string) {
    return getByIdRequest<CategoriesDetailsResponse>("category", id);
}

export function createCategory(token: string, body: CreateCategoryBody) {
    return postRequest<CreateCategoryBody, ApiResponse<CategoryType>>("category", token, body);
}

export function updateCategory(token: string, body: UpdateCategoryBody) {
    return putRequest<UpdateCategoryBody, ApiResponse<CategoryType>>("category", token, body);
}

export function deleteCategory(token: string, id: string) {
    return deleteRequest<ApiResponse<void>>("category", token, id);
}