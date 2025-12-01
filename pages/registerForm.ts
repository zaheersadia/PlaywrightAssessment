import {Page, Locator, expect} from '@playwright/test';

export class RegisterForm {
    readonly page: Page;
    readonly firstNameInput: Locator;
    readonly lastNameInput: Locator;
    readonly addressInput: Locator;
    readonly cityInput: Locator;
    readonly stateInput: Locator;
    readonly zipCodeInput: Locator;
    readonly phoneInput: Locator;
    readonly ssnInput: Locator;
    readonly usernameInput: Locator;
    readonly passwordInput: Locator;
    readonly confirmPasswordInput: Locator;
    readonly registerButton: Locator;
    readonly successText: Locator;

    constructor(page: Page) {
        this.page = page;
        this.firstNameInput = page.locator('input[name="customer.firstName"]');
        this.lastNameInput = page.locator('input[name="customer.lastName"]');
        this.addressInput = page.locator('input[name="customer.address.street"]');
        this.cityInput = page.locator('input[name="customer.address.city"]');
        this.stateInput = page.locator('input[name="customer.address.state"]');
        this.zipCodeInput = page.locator('input[name="customer.address.zipCode"]');
        this.phoneInput = page.locator('input[name="customer.phoneNumber"]');
        this.ssnInput = page.locator('input[name="customer.ssn"]');
        this.usernameInput = page.locator('input[name="customer.username"]');
        this.passwordInput = page.locator('input[name="customer.password"]');
        this.confirmPasswordInput = page.locator('input[name="repeatedPassword"]');
        this.registerButton = page.locator('input[value="Register"]');
        this.successText = page.locator('text=Your account was created successfully. You are now logged in.');
    }
    async register(userData: {
        firstName: string;
        lastName: string;
        address: string;
        city: string;
        state: string;
        zipCode: string;
        phone: string;
        ssn: string;
        username: string;
        password: string;
        confirmPassword: string;
    }) {
        await this.firstNameInput.fill(userData.firstName);
        await this.lastNameInput.fill(userData.lastName);
        await this.addressInput.fill(userData.address);
        await this.cityInput.fill(userData.city);
        await this.stateInput.fill(userData.state);
        await this.zipCodeInput.fill(userData.zipCode);
        await this.phoneInput.fill(userData.phone);
        await this.ssnInput.fill(userData.ssn);
        await this.usernameInput.fill(userData.username);
        await this.passwordInput.fill(userData.password);
        await this.confirmPasswordInput.fill(userData.confirmPassword);
        await this.registerButton.click();
        await expect(this.successText).toBeVisible();
        }
}