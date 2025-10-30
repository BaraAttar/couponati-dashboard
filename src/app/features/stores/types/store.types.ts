export interface MultiLangField {
    ar: string;
    en: string;
}

// الحقول المشتركة بين جميع الـ DTOs
interface BaseStore {
    _id: string;
    icon?: string;
    banner?: string;
    link?: string;
    active: boolean;
    order: number;
    coupons: string[];
    categoryIds: string[];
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

// استجابة API عامة Generic
export interface ApiResponse<T> {
    success: boolean;
    data: T;
    message?: string;
}

// أنواع الردود الخاصة بكل استخدام
export type StoresListResponse = ApiResponse<StoresListType[]>;
export type StoreDetailsResponse = ApiResponse<StoreType>;
