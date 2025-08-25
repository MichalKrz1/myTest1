import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

// Load environment variables (if using dotenv, uncomment the next line)
// import 'dotenv/config';

// Use environment variables for credentials, fallback to defaults if not set
const USERNAME = process.env.TEST_USERNAME || 'practice';
const PASSWORD = process.env.TEST_PASSWORD || 'SuperSecretPassword!';

test.describe('Login Page', () => {
  test('should login with valid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();

    await loginPage.login(USERNAME, PASSWORD);

    await expect(loginPage.logoutLink).toBeVisible();
    await expect(loginPage.successMessage).toContainText('You logged into a secure area!');
  });

  test('should show error with invalid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();

    await loginPage.login('wronguser', 'wrongpassword');

    await expect(loginPage.errorMessage).toContainText('Your username is invalid!');
  });
});