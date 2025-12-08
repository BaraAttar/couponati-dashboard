export interface BannerType {
    _id: string;
    name: string;
    image: string;
    link?: string;
    active: boolean;
    order: number;
    createdAt: Date;
    updatedAt: Date;
}


export type CreateBannerBody = {
    name: string;
    image: string;
    link?: string;
    active: boolean;
    order: number;
}

export type UpdateBannerBody = {
    name?: string;
    image?: string;
    link?: string;
    active?: boolean;
    order?: number;
}

export interface ApiResponse<T> {
    success: boolean;
    data: T;
    message?: string;
}

export type BannersListResponse = ApiResponse<BannerType[]>;
export type BannersDetailsResponse = ApiResponse<BannerType>;
