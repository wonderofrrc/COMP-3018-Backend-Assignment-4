import { Loan, loans } from "../models/loanModel";
import { AppError } from "../errors/errors";
import { HTTP_STATUS } from "../../../constants/httpConstants";

export const getAllLoans = (): Loan[] => {
    return loans;
};

export const getLoanById = (id: number): Loan => {
    const loan: Loan | undefined = loans.find(
        (item: Loan): boolean => item.id === id
    );

    if (!loan) {
        throw new AppError(
            "Loan application not found",
            "LOAN_NOT_FOUND",
            HTTP_STATUS.NOT_FOUND
        );
    }

    return loan;
};

export const createLoan = (applicant: string, amount: number): Loan => {
    const nextId: number =
        loans.length > 0
            ? Math.max(...loans.map((item: Loan): number => item.id)) + 1
            : 1;

    const newLoan: Loan = {
        id: nextId,
        applicant: applicant,
        amount: amount,
        status: "pending",
        createdAt: new Date().toISOString(),
    };

    loans.push(newLoan);
    return newLoan;
};

export const updateLoan = (id: number, status: string): Loan => {
    const loan: Loan = getLoanById(id);
    loan.status = status;
    return loan;
};

export const deleteLoan = (id: number): void => {
    const index: number = loans.findIndex(
        (item: Loan): boolean => item.id === id
    );

    if (index === -1) {
        throw new AppError(
            "Loan application not found",
            "LOAN_NOT_FOUND",
            HTTP_STATUS.NOT_FOUND
        );
    }

    loans.splice(index, 1);
};
