export interface MultiLangField {
    ar: string;
    en: string;
}

// الحقول المشتركة بين جميع الـ DTOs
interface BaseStore {
    _id: string;
    icon?: string | null;
    banner?: string | null;
    link?: string;
    active: boolean;
    order: number;
    coupons: string[];
    category: string[];
    createdAt: Date;
    updatedAt: Date;
}

// النوع المختصر المستخدم في قائمة Stores بالـ Dashboard
export interface StoresListType extends BaseStore {
    name: string;
    description?: string;
}

// النوع الكامل المستخدم في صفحة التفاصيل والتحرير
export interface StoreType extends BaseStore {
    name: MultiLangField;
    description?: MultiLangField;
}

// نوع البيانات للـ Form (قبل الإرسال للـ API)
export interface StoreFormData {
    name: MultiLangField;
    description: MultiLangField;
    category: string[]; // سيتم تحويلها لـ categoryIds
    icon: File | null;
    banner: File | null;
    link: string;
    active: boolean;
}

// نوع البيانات المرسلة للـ API (Create/Update)
export interface CreateStoreDTO {
    name: MultiLangField;
    description?: MultiLangField;
    category: string[];
    icon?: File;
    banner?: File;
    link?: string;
    active: boolean;
}

export type UpdateStoreBody = {
    id: string;
    name?: {
        ar?: string;
        en?: string;
    };
    description?: {
        ar?: string;
        en?: string;
    };
    category?: string[];
    icon?: string | null;
    banner?: string | null;
    link?: string;
    active?: boolean;
};


// استجابة API عامة Generic
export interface ApiResponse<T> {
    success: boolean;
    data: T;
    message?: string;
}

// أنواع الردود الخاصة بكل استخدام
export type StoresListResponse = ApiResponse<StoresListType[]>;
export type StoreDetailsResponse = ApiResponse<StoreType>;