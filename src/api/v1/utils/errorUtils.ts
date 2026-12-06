/**
 * @param error - Unknown thrown value
 * @returns Message string
 */
export const getErrorMessage = (error: unknown): string => {
    if (error instanceof Error) {
        return error.message;
    }
    return String(error);
};

/**
 * @param error - Unknown thrown value
 * @returns Error code string
 */
export const getErrorCode = (error: unknown): string => {
    if (error instanceof Error) {
        return (error as { code?: string }).code || "UNKNOWN_ERROR";
    }
    return "UNKNOWN_ERROR";
};
