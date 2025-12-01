import{test} from'@playwright/test';
import{LoginPage}from'../pages/loginPage';
import{RegisterForm}from'../pages/registerForm';
import { generateTestUser } from '../utils/testUserfactory';

test.describe('Parabank Application Tests',()=>{
    let loginPage:LoginPage;
    let registerForm:RegisterForm;
    test.beforeEach(async({page})=>{
        loginPage=new LoginPage(page);
        registerForm=new RegisterForm(page);
        await loginPage.navigate();
    });
    test('User can register successfully with valid data',async()=>{
        const userData = generateTestUser();
        await loginPage.registerUser();
        await registerForm.register(userData);
    });

    test('User cannot login with invalid credentials',async({page})=>{
        await loginPage.login('invalidUser','invalidPass');
        const errorMessage=await loginPage.getErrorMessage();
        test.expect(errorMessage).toBe('The username and password could not be verified.');
    });

    test('User can login successfully with valid credentials',async({page})=>{
        const validUsername='johndoe';
        const validPassword='Password123';
        await loginPage.login(validUsername,validPassword);
        await test.expect(page).toHaveURL(/.*overview\.htm$/);
    });

    test('Registered user can login successfully',async({page})=>{
        const userData = generateTestUser();
        await loginPage.registerUser();
        await registerForm.register(userData);
        await loginPage.login(userData.username, userData.password);
        await test.expect(page).toHaveURL(/.*overview\.htm$/);
        });
});