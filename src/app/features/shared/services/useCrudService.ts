import axios, { AxiosError, InternalAxiosRequestConfig } from "axios";
import Cookies from "js-cookie";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";
if (!API_URL) throw new Error("NEXT_PUBLIC_API_URL is not defined");

// 1. إعداد Axios Instance
const apiClient = axios.create({
    baseURL: API_URL,
    headers: { "Content-Type": "application/json" },
});

// 2. إعداد Interceptor لحقن التوكن تلقائياً
apiClient.interceptors.request.use(
    (config: InternalAxiosRequestConfig) => {
        const token = Cookies.get("token");
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

// Helper function to handle errors
function normalizeError(error: unknown): never {
    if (error instanceof AxiosError) {
        const response = error.response;
        throw {
            type: "AxiosError",
            message: response?.data?.message || error.message || "Server error",
            status: response?.status || 500,
            details: response?.data
        };
    }
    throw { message: "Unexpected error", status: 500 };
}

const ADMIN_PREFIX = "/admin"; // نستخدم مسار نسبي لأن baseURL محدد

// ==========================================================
// الدوال المعدلة (بدون تمرير token)
// ==========================================================

// GET
export async function getRequest<TResponse>(
    endpoint: string,
    params?: Record<string, string | number | boolean>
): Promise<TResponse> {
    try {
        // لاحظ: لم نعد نمرر التوكن، الانترسبتور سيقوم بالمهمة
        const res = await apiClient.get(`/${endpoint}`, { params });
        return res.data;
    } catch (error) {
        normalizeError(error);
    }
}

// GET BY ID
export async function getByIdRequest<TResponse>(
    endpoint: string,
    id: string
): Promise<TResponse> {
    try {
        const res = await apiClient.get(`/${endpoint}/${id}`);
        return res.data;
    } catch (error) {
        normalizeError(error);
    }
}

// CREATE (POST) - تم إزالة معامل token
export async function postRequest<Tbody, TResponse>(
    endpoint: string,
    body: Tbody
): Promise<TResponse> {
    try {
        // نفترض أن كل عمليات الـ POST تذهب لـ /admin حسب الكود القديم
        // أو يمكنك تمرير المسار كاملاً في الـ endpoint
        const url = endpoint.startsWith("admin") ? `/${endpoint}` : `${ADMIN_PREFIX}/${endpoint}`;

        const res = await apiClient.post(url, body);
        return res.data;
    } catch (error) {
        normalizeError(error);
    }
}

// UPDATE (PUT) - تم إزالة معامل token
export async function putRequest<Tbody extends { id: string }, TResponse>(
    endpoint: string,
    body: Tbody
): Promise<TResponse> {
    try {
        const url = endpoint.startsWith("admin") ? `/${endpoint}/${body.id}` : `${ADMIN_PREFIX}/${endpoint}/${body.id}`;

        const res = await apiClient.put(url, body);
        return res.data;
    } catch (error) {
        normalizeError(error);
    }
}

// DELETE - تم إزالة معامل token
export async function deleteRequest<TResponse = void>(
    endpoint: string,
    id: string,
): Promise<TResponse> {
    try {
        const url = endpoint.startsWith("admin") ? `/${endpoint}/${id}` : `${ADMIN_PREFIX}/${endpoint}/${id}`;

        const res = await apiClient.delete(url);
        return res.data;
    } catch (error) {
        normalizeError(error);
    }
}