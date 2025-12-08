export interface BaseCategory {
    _id: string;
    active: boolean;
    order: number;
    icon: string;
    createdAt: Date;
    updatedAt: Date;
}

export interface CategoriesListType extends BaseCategory {
    name: string;
    storesCount?: number;
}

export interface CategoryType extends BaseCategory {
    name: {
        ar: string;
        en: string;
    };
}

export type CreateCategoryBody = {
    name: {
        ar: string;
        en: string;
    };
    icon?: string | null;
    active?: boolean;
    order?: number;
};

export type UpdateCategoryBody = {
    id: string;
    name?: {
        ar?: string;
        en?: string;
    };
    icon?: string | null;
    active?: boolean;
    order?: number;
};

export interface ApiResponse<T> {
    success: boolean;
    data: T;
    message?: string;
}

export type CategoriesListResponse = ApiResponse<CategoriesListType[]>;
export type CategoriesDetailsResponse = ApiResponse<CategoryType>;
