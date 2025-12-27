import { CategoryType, ApiResponse, CategoriesDetailsResponse, CategoriesListResponse, CreateCategoryBody, UpdateCategoryBody } from "../types/category.types";
import { deleteRequest, getByIdRequest, getRequest, postRequest, putRequest } from "../../shared/services/useCrudService";

export function getCategories(params?: { name?: string; status?: string; page?: number, limit?: number }) {
    return getRequest<CategoriesListResponse>("category", params);
}

export function getCategoryById(id: string) {
    return getByIdRequest<CategoriesDetailsResponse>("category", id);
}

export function createCategory(body: CreateCategoryBody) {
    return postRequest<CreateCategoryBody, ApiResponse<CategoryType>>("category", body);
}

export function updateCategory(body: UpdateCategoryBody) {
    return putRequest<UpdateCategoryBody, ApiResponse<CategoryType>>("category", body);
}

export function deleteCategory(id: string) {
    return deleteRequest<ApiResponse<void>>("category", id);
}