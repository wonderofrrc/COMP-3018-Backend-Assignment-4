interface ErrorResponse {
    success: false;
    error: {
        message: string;
        code: string;
    };
    timestamp: string;
}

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
