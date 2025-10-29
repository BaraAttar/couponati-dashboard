import axios from "axios";

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';

if (!API_URL) {
    throw new Error('NEXT_PUBLIC_API_URL is not defined');
}

export async function loginUser(data: { userName: string; password: string }) {
    const res = await axios.post(`${API_URL}/admin/auth/login`, data, {
        headers: { "Content-Type": "application/json" },
    });
    return res.data;
}

export async function registerUser(data: { userName: string; password: string }) {
    const res = await axios.post(`${API_URL}/admin/auth/signup`, data, {
        headers: { "Content-Type": "application/json" },
    });
    return res.data;
}