type ApiError = {
    message: string;
    status: number;
}

// TODO: use it as global handleError in all try catchs
export function getErrorMessage(error: unknown): string {
    if (error && typeof error === 'object' && 'message' in error) {
        return (error as ApiError).message || "Unexpected error";
    }

    if (typeof error === 'string') {
        return error;
    }

    if (error instanceof Error) {
        return error.message;
    }

    return "Unexpected error";
}