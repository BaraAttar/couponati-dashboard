export interface CouponsListType {
    _id: string;
    code: string;
    discount: number;
    usedCount?: number;
    description?: string;
    expiryDate?: Date;
    active: boolean;
    store: string;
    createdAt: Date;
    updatedAt: Date;
}
export interface CouponDetailsType {
    _id: string;
    code: string;
    discount: number;
    usedCount?: number;
    description?: {
        ar: string
        en: string
    };
    expiryDate?: Date;
    active: boolean;
    store: string;
    createdAt: Date;
    updatedAt: Date;
}

export interface CreateCouponBody {
    code: string;
    discount: number;
    usedCount?: number;
    description?: {
        ar: string
        en: string
    };
    expiryDate?: Date;
    active: boolean;
    store: string;
}

export interface UpdateCouponBody {
    code?: string;
    discount?: number;
    usedCount?: number;
    description?: {
        ar?: string
        en?: string
    };
    expiryDate?: Date;
    active?: boolean;
    store?: string;
}

export interface ApiResponse<T> {
    success: boolean;
    data: T;
    message?: string;
}

export type CouponsListResponse = ApiResponse<CouponsListType[]>;
export type CouponDetailsResponse = ApiResponse<CouponDetailsType>;
