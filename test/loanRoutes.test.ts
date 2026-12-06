import request, { Response } from "supertest";
import app from "../src/app";
import { loans } from "../src/api/v1/models/loanModel";
import { auth } from "../src/config/firebaseConfig";

const seedLoans = (): void => {
    loans.length = 0;
    loans.push(
        {
            id: 1,
            applicant: "John Smith",
            amount: 50000,
            status: "pending",
            createdAt: "2025-01-10T10:00:00.000Z",
        },
        {
            id: 2,
            applicant: "Sarah Johnson",
            amount: 150000,
            status: "under_review",
            createdAt: "2025-01-08T10:00:00.000Z",
        },
        {
            id: 3,
            applicant: "Michael Chen",
            amount: 500000,
            status: "pending",
            createdAt: "2025-01-05T10:00:00.000Z",
        },
        {
            id: 4,
            applicant: "Emily Williams",
            amount: 1000000,
            status: "flagged",
            createdAt: "2025-01-03T10:00:00.000Z",
        }
    );
};

const mockToken = (uid: string, role: string): void => {
    (auth.verifyIdToken as jest.Mock).mockResolvedValue({
        uid: uid,
        role: role,
    });
};

describe("Loan routes create and get", (): void => {
    beforeEach((): void => {
        seedLoans();
    });

    it("should return all loan applications", async (): Promise<void> => {
        // Arrange
        mockToken("officer-uid", "officer");

        // Act
        const response: Response = await request(app)
            .get("/api/v1/loans")
            .set("Authorization", "Bearer officer-token");

        // Assert
        expect(response.status).toBe(200);
        expect(response.body.message).toBe("Loan applications retrieved");
        expect(response.body.count).toBe(4);
        expect(response.body.data).toHaveLength(4);
    });

    it("should return a loan application by id", async (): Promise<void> => {
        // Arrange
        mockToken("officer-uid", "officer");

        // Act
        const response: Response = await request(app)
            .get("/api/v1/loans/1")
            .set("Authorization", "Bearer officer-token");

        // Assert
        expect(response.status).toBe(200);
        expect(response.body.message).toBe("Loan application retrieved");
        expect(response.body.data.id).toBe(1);
        expect(response.body.data.applicant).toBe("John Smith");
    });

    it("should create a loan application", async (): Promise<void> => {
        // Arrange
        mockToken("manager-uid", "manager");
        const newLoan: { applicant: string; amount: number } = {
            applicant: "Test User",
            amount: 75000,
        };

        // Act
        const response: Response = await request(app)
            .post("/api/v1/loans")
            .set("Authorization", "Bearer manager-token")
            .send(newLoan);

        // Assert
        expect(response.status).toBe(201);
        expect(response.body.message).toBe("Loan application created");
        expect(response.body.data.applicant).toBe("Test User");
        expect(response.body.data.amount).toBe(75000);
        expect(response.body.data.status).toBe("pending");
        expect(response.body.data.id).toBe(5);
    });
});

describe("Loan routes update and delete", (): void => {
    beforeEach((): void => {
        seedLoans();
    });

    it("should update a loan application status", async (): Promise<void> => {
        // Arrange
        mockToken("manager-uid", "manager");
        const updateBody: { status: string } = {
            status: "under_review",
        };

        // Act
        const response: Response = await request(app)
            .put("/api/v1/loans/1")
            .set("Authorization", "Bearer manager-token")
            .send(updateBody);

        // Assert
        expect(response.status).toBe(200);
        expect(response.body.message).toBe("Loan application updated");
        expect(response.body.data.id).toBe(1);
        expect(response.body.data.status).toBe("under_review");
    });

    it("should delete a loan application", async (): Promise<void> => {
        // Arrange
        mockToken("admin-uid", "admin");

        // Act
        const response: Response = await request(app)
            .delete("/api/v1/loans/2")
            .set("Authorization", "Bearer admin-token");

        // Assert
        expect(response.status).toBe(200);
        expect(response.body.message).toBe("Loan application deleted");
    });

    it("should return 404 when loan application is not found", async (): Promise<void> => {
        // Arrange
        mockToken("officer-uid", "officer");

        // Act
        const response: Response = await request(app)
            .get("/api/v1/loans/999")
            .set("Authorization", "Bearer officer-token");

        // Assert
        expect(response.status).toBe(404);
        expect(response.body.success).toBe(false);
        expect(response.body.error.message).toBe("Loan application not found");
        expect(response.body.error.code).toBe("LOAN_NOT_FOUND");
    });
});

describe("Loan routes auth errors", (): void => {
    beforeEach((): void => {
        seedLoans();
    });

    it("should return 401 when no token is provided", async (): Promise<void> => {
        // Act
        const response: Response = await request(app).get("/api/v1/loans");

        // Assert
        expect(response.status).toBe(401);
        expect(response.body.success).toBe(false);
        expect(response.body.error.message).toBe(
            "Unauthorized: No token provided"
        );
        expect(response.body.error.code).toBe("TOKEN_NOT_FOUND");
    });

    it("should return 403 when role is insufficient", async (): Promise<void> => {
        // Arrange
        mockToken("officer-uid", "officer");

        // Act
        const response: Response = await request(app)
            .post("/api/v1/loans")
            .set("Authorization", "Bearer officer-token")
            .send({
                applicant: "Test User",
                amount: 75000,
            });

        // Assert
        expect(response.status).toBe(403);
        expect(response.body.success).toBe(false);
        expect(response.body.error.message).toBe(
            "Forbidden: Insufficient role"
        );
        expect(response.body.error.code).toBe("INSUFFICIENT_ROLE");
    });
});
