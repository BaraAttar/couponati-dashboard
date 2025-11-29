import axios, { AxiosError } from "axios";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";
if (!API_URL) throw new Error("NEXT_PUBLIC_API_URL is not defined");

const ADMIN_PREFIX = `${API_URL}/admin`;

const JSON_HEADERS = { "Content-Type": "application/json" };

function authHeaders(token: string) {
    return { Authorization: `Bearer ${token}` };
}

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

// get
export async function getRequest<TResponse>(
    endpoint: string,
    params?: Record<string, string | number | boolean>
): Promise<TResponse> {
    try {
        const res = await axios.get(`${API_URL}/${endpoint}`, {
            params,
            headers: JSON_HEADERS,
        });
        return res.data;
    } catch (error) {
        normalizeError(error);
    }
}

// get by id
export async function getByIdRequest<TResponse>(
    endpoint: string,
    id: string
): Promise<TResponse> {
    try {
        const res = await axios.get(`${API_URL}/${endpoint}/${id}`, {
            headers: JSON_HEADERS,
        });
        return res.data;
    } catch (error) {
        normalizeError(error);
    }
}

// create
export async function postRequest<Tbody, TResponse>(
    endpoint: string,
    token: string,
    body: Tbody
): Promise<TResponse> {
    try {
        const res = await axios.post(
            `${ADMIN_PREFIX}/${endpoint}`,
            body,
            { headers: authHeaders(token) }
        );
        return res.data;
    } catch (error) {
        normalizeError(error);
    }
}

// update
export async function putRequest<
    Tbody extends { id: string },
    TResponse
>(
    endpoint: string,
    token: string,
    body: Tbody
): Promise<TResponse> {
    try {
        const res = await axios.put(
            `${ADMIN_PREFIX}/${endpoint}/${body.id}`,
            body,
            { headers: authHeaders(token) }
        );
        return res.data;
    } catch (error) {
        normalizeError(error);
    }
}

// delete
export async function deleteRequest<TResponse = void>(
    endpoint: string,
    token: string,
    id: string,
): Promise<TResponse> {
    try {
        const res = await axios.delete(
            `${ADMIN_PREFIX}/${endpoint}/${id}`,
            { headers: authHeaders(token) }
        );
        return res.data;
    } catch (error) {
        normalizeError(error);
    }
}