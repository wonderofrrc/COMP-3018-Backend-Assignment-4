import { Request, Response, NextFunction } from "express";
import { HTTP_STATUS } from "../../../constants/httpConstants";
import * as loanService from "../services/loanService";
import { Loan } from "../models/loanModel";

export const getAllLoans = (
    _req: Request,
    res: Response,
    next: NextFunction
): void => {
    try {
        const loanList: Loan[] = loanService.getAllLoans();

        res.status(HTTP_STATUS.OK).json({
            message: "Loan applications retrieved",
            count: loanList.length,
            data: loanList,
        });
    } catch (error: unknown) {
        next(error);
    }
};

export const getLoanById = (
    req: Request,
    res: Response,
    next: NextFunction
): void => {
    try {
        const id: number = Number(req.params.id as string);
        const loan: Loan = loanService.getLoanById(id);

        res.status(HTTP_STATUS.OK).json({
            message: "Loan application retrieved",
            data: loan,
        });
    } catch (error: unknown) {
        next(error);
    }
};

export const createLoan = (
    req: Request,
    res: Response,
    next: NextFunction
): void => {
    try {
        const applicant: string = req.body.applicant as string;
        const amount: number = req.body.amount as number;
        const newLoan: Loan = loanService.createLoan(applicant, amount);

        res.status(HTTP_STATUS.CREATED).json({
            message: "Loan application created",
            data: newLoan,
        });
    } catch (error: unknown) {
        next(error);
    }
};

export const updateLoan = (
    req: Request,
    res: Response,
    next: NextFunction
): void => {
    try {
        const id: number = Number(req.params.id as string);
        const status: string = req.body.status as string;
        const updatedLoan: Loan = loanService.updateLoan(id, status);

        res.status(HTTP_STATUS.OK).json({
            message: "Loan application updated",
            data: updatedLoan,
        });
    } catch (error: unknown) {
        next(error);
    }
};

export const deleteLoan = (
    req: Request,
    res: Response,
    next: NextFunction
): void => {
    try {
        const id: number = Number(req.params.id as string);
        loanService.deleteLoan(id);

        res.status(HTTP_STATUS.OK).json({
            message: "Loan application deleted",
        });
    } catch (error: unknown) {
        next(error);
    }
};
