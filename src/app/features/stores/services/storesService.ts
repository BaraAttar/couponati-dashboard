import axios from "axios";

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';

if (!API_URL) {
    throw new Error('NEXT_PUBLIC_API_URL is not defined');
}

import { StoresListResponse } from "../types/store.types";

export async function getStores(name?: string): Promise<StoresListResponse> {
    const res = await axios.get(`${API_URL}/store`, {
        params: name ? { name } : undefined,
        headers: { "Content-Type": "application/json" },
    });
    return res.data;
}