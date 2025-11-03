import axios from "axios";

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';

if (!API_URL) {
    throw new Error('NEXT_PUBLIC_API_URL is not defined');
}

import { ApiResponse, StoreDetailsResponse, StoreFormData, StoresListResponse, StoreType, UpdateStoreBody } from "../types/store.types";

export async function getStores(name?: string): Promise<StoresListResponse> {
    const res = await axios.get(`${API_URL}/store`, {
        params: name ? { name } : undefined,
        headers: { "Content-Type": "application/json" },
    });
    return res.data;
}

export async function getStoreById(Id: string): Promise<StoreDetailsResponse> {
    const res = await axios.get(`${API_URL}/store/${Id}`, {
        headers: { "Content-Type": "application/json" },
    });
    return res.data;
}



export async function postStore(body: StoreFormData, cookie: string): Promise<ApiResponse<StoreType>> {
    console.log("axios post:", body);

    const res = await axios.post(`${API_URL}/admin/store`, body, {
        headers: {
            "Authorization": `Bearer ${cookie}`
        },
    });

    return res.data;
}

export const updateStore = async (body: UpdateStoreBody, token: string) => {
    const { data } = await axios.put(
        `${API_URL}/admin/stores/${body.id}`,
        body,
        {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        }
    );

    return data;
};
