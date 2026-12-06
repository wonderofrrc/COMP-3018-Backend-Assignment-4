import express, { Router } from "express";
import * as loanController from "../controllers/loanController";

const router: Router = express.Router();

router.get("/", loanController.getAllLoans);
router.post("/", loanController.createLoan);
router.get("/:id", loanController.getLoanById);
router.put("/:id", loanController.updateLoan);
router.delete("/:id", loanController.deleteLoan);

export default router;
