export function generateTestUser() {
    const random = Date.now();
    return {
        firstName: `TestFirstName${random}`,
        lastName: `TestLastName${random}`,
        address: `123 Test St ${random} Apt 4`,
        city: `TestCity${random}`,
        state: `TS`,
        zipCode: `12345`,
        phone: `123-456-7890`,
        ssn: `123-45-6789`,
        username: `testuser${random}`,
        password: `Test@1234`,
        confirmPassword: `Test@1234`,
    };
}