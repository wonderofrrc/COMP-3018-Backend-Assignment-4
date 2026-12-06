export interface ApiResponse<T> {
    status: string;
    data?: T;
    message?: string;
    error?: string;
    code?: string;
}

interface ErrorResponse {
    success: false;
    error: {
        message: string;
        code: string;
    };
    timestamp: string;
}

export const successResponse = <T>(
    data?: T,
    message?: string
): ApiResponse<T> => ({
    status: "success",
    data,
    message,
});

/**
 * @param message - Error message
 * @param code - Error code
 * @returns Formatted error response
 */
export const errorResponse = (message: string, code: string): ErrorResponse => ({
    success: false,
    error: {
        message,
        code,
    },
    timestamp: new Date().toISOString(),
});
