import { Request, Response, NextFunction } from "express";
import { UserRecord } from "firebase-admin/auth";
import { auth } from "../../../config/firebaseConfig";
import { successResponse } from "../models/responseModel";
import { HTTP_STATUS } from "../../../constants/httpConstants";

/**
 * Returns a Firebase Auth user by id.
 */
export const getUserDetails = async (
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> => {
    const id: string = req.params.id as string;

    try {
        const user: UserRecord = await auth.getUser(id);
        res.status(HTTP_STATUS.OK).json(successResponse(user));
    } catch (error: unknown) {
        next(error);
    }
};
