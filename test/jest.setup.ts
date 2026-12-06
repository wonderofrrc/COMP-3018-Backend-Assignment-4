jest.mock("../src/config/firebaseConfig", () => ({
    auth: {
        verifyIdToken: jest.fn(),
        getUser: jest.fn(),
        setCustomUserClaims: jest.fn(),
    },
    db: {
        collection: jest.fn(),
        doc: jest.fn(),
    },
}));

afterEach((): void => {
    jest.clearAllMocks();
});

afterAll((): void => {
    jest.resetModules();
});
