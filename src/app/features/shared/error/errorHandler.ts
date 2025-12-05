type ApiError = {
    message: string;
    status: number;
}

interface AxiosLikeError {
    response: {
        data: {
            message: string;
        }
    }
}

function isAxiosLikeError(error: unknown): error is AxiosLikeError {
    return (
        typeof error === 'object' &&
        error !== null &&
        'response' in error &&
        typeof (error as Record<string, unknown>).response === 'object' &&
        (error as Record<string, unknown>).response !== null &&
        'data' in ((error as Record<string, unknown>).response as Record<string, unknown>) &&
        typeof (((error as Record<string, unknown>).response as Record<string, unknown>).data as Record<string, unknown>)?.message === 'string'
    );
}

export function getErrorMessage(error: unknown): string {

    if (isAxiosLikeError(error)) {
        return error.response.data.message;
    }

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