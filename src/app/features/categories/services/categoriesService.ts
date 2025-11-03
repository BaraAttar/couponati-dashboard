import axios from "axios";

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';

if (!API_URL) {
    throw new Error('NEXT_PUBLIC_API_URL is not defined');
}

import { CategoriesListResponse, CreateCategoryBody } from "../types/category.types";

export async function getCategories(name?: string): Promise<CategoriesListResponse> {
    const res = await axios.get(`${API_URL}/category`, {
        params: name ? { name } : undefined,
        headers: { "Content-Type": "application/json" },
    });
    return res.data;
}

export const postCategory = async (body: CreateCategoryBody, token: string) => {
    const { data } = await axios.post(
        `${API_URL}/admin/category`,
        body,
        {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        }
    );

    return data;
};