import express, { Router } from "express";
import * as loanController from "../controllers/loanController";
import authenticate from "../middleware/authenticate";
import isAuthorized from "../middleware/authorize";

const router: Router = express.Router();

router.get(
    "/",
    authenticate,
    isAuthorized({ hasRole: ["officer", "manager", "admin"] }),
    loanController.getAllLoans
);

router.post(
    "/",
    authenticate,
    isAuthorized({ hasRole: ["manager", "admin"] }),
    loanController.createLoan
);

router.get(
    "/:id",
    authenticate,
    isAuthorized({ hasRole: ["officer", "manager", "admin"] }),
    loanController.getLoanById
);

router.put(
    "/:id",
    authenticate,
    isAuthorized({ hasRole: ["manager", "admin"] }),
    loanController.updateLoan
);

router.delete(
    "/:id",
    authenticate,
    isAuthorized({ hasRole: ["admin"] }),
    loanController.deleteLoan
);

export default router;
