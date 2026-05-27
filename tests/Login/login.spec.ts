import { test, expect } from '../../Fixtures/Login/login.fixture';
import { Logger } from '../../Helpers/logger';
import { getEnvData } from '../../Helpers/Environment/env.data.utility';
import loginData from '../../Test-data/Login/login.data.json';

test.describe('Login Functionality', () => {
  test.beforeEach(async () => {
    Logger.testStart('Login Test');
  });

  test.afterEach(async () => {
    Logger.testEnd('Login Test', 'COMPLETED');
  });

  test('TC001: Should login successfully with valid credentials', async ({ loginPage, page }) => {
    await test.step('Go to application URL and verify login page is loaded', async () => {
      await loginPage.navigateToLoginPage();
      await loginPage.verifyLoginPageLoaded();
    });

    await test.step('Enter valid username and password', async () => {
      const { username, password } = getEnvData(loginData.validCredentials);
      await loginPage.fill(loginPage.usernameInput, username);
      await loginPage.fill(loginPage.passwordInput, password);
    });

    await test.step('Click Login button and wait for page to load', async () => {
      await loginPage.click(loginPage.loginButton);
      await page.waitForLoadState('networkidle', { timeout: 15000 });
    });

    await test.step('Verify dashboard page title is "Bipros EPPM"', async () => {
      await expect(page).toHaveTitle('Bipros EPPM', { timeout: 15000 });
    });
  });

  test('TC002: Should display error with invalid credentials', async ({ loginPage }) => {
    await test.step('Go to application URL and verify login page is loaded', async () => {
      await loginPage.navigateToLoginPage();
      await loginPage.verifyLoginPageLoaded();
    });

    await test.step('Enter invalid username and password', async () => {
      const invalidCreds = loginData.invalidCredentials[0];
      await loginPage.fill(loginPage.usernameInput, invalidCreds.username);
      await loginPage.fill(loginPage.passwordInput, invalidCreds.password);
    });

    await test.step('Click Login button', async () => {
      await loginPage.click(loginPage.loginButton);
    });

    await test.step('Verify error message is displayed', async () => {
      await loginPage.verifyErrorMessage();
    });
  });

  test('TC003: Should show required field error when username is empty', async ({ loginPage }) => {
    await test.step('Go to application URL', async () => {
      await loginPage.navigateToLoginPage();
    });

    await test.step('Leave username empty and enter password', async () => {
      const { password } = getEnvData(loginData.validCredentials);
      await loginPage.fill(loginPage.passwordInput, password);
    });

    await test.step('Click Login button', async () => {
      await loginPage.click(loginPage.loginButton);
    });

    await test.step('Verify required field error is displayed', async () => {
      await loginPage.verifyErrorMessage();
    });
  });

  test('TC004: Should show required field error when password is empty', async ({ loginPage }) => {
    await test.step('Go to application URL', async () => {
      await loginPage.navigateToLoginPage();
    });

    await test.step('Enter username and leave password empty', async () => {
      const { username } = getEnvData(loginData.validCredentials);
      await loginPage.fill(loginPage.usernameInput, username);
    });

    await test.step('Click Login button', async () => {
      await loginPage.click(loginPage.loginButton);
    });

    await test.step('Verify required field error is displayed', async () => {
      await loginPage.verifyErrorMessage();
    });
  });

  test('TC005: Should show error when both username and password are empty', async ({ loginPage }) => {
    await test.step('Go to application URL and verify login page is loaded', async () => {
      await loginPage.navigateToLoginPage();
      await loginPage.verifyLoginPageLoaded();
    });

    await test.step('Click Login button without entering any credentials', async () => {
      await loginPage.click(loginPage.loginButton);
    });

    await test.step('Verify error message is displayed', async () => {
      await loginPage.verifyErrorMessage();
    });
  });

  test('TC006: Username and password fields should accept uppercase letters without validation errors', async ({ loginPage }) => {
    await test.step('Go to application URL', async () => {
      await loginPage.navigateToLoginPage();
    });

    await test.step('Type uppercase letters into username field', async () => {
      await loginPage.fill(loginPage.usernameInput, loginData.caseVariants.uppercaseUsername);
    });

    await test.step('Verify username field accepted uppercase input and shows no inline error', async () => {
      await expect(loginPage.usernameInput).toHaveValue(loginData.caseVariants.uppercaseUsername);
      await loginPage.usernameInput.press('Tab');
      await expect(loginPage.usernameInput).not.toHaveAttribute('aria-invalid', 'true');
    });

    await test.step('Type uppercase letters into password field', async () => {
      await loginPage.fill(loginPage.passwordInput, loginData.caseVariants.uppercasePassword);
    });

    await test.step('Verify password field accepted uppercase input and shows no inline error', async () => {
      await expect(loginPage.passwordInput).toHaveValue(loginData.caseVariants.uppercasePassword);
      await loginPage.passwordInput.press('Tab');
      await expect(loginPage.passwordInput).not.toHaveAttribute('aria-invalid', 'true');
    });

    await test.step('Submit form and verify it is not blocked by format validation', async () => {
      await loginPage.click(loginPage.loginButton);
      await loginPage.verifyErrorMessage();
    });
  });

  test('TC007: Username and password fields should accept special characters without validation errors', async ({ loginPage }) => {
    await test.step('Go to application URL', async () => {
      await loginPage.navigateToLoginPage();
    });

    await test.step('Type special characters into username field', async () => {
      await loginPage.fill(loginPage.usernameInput, loginData.specialCharCredentials.usernameWithSpecialChars);
    });

    await test.step('Verify username field accepted special characters and shows no inline error', async () => {
      await expect(loginPage.usernameInput).toHaveValue(loginData.specialCharCredentials.usernameWithSpecialChars);
      await loginPage.usernameInput.press('Tab');
      await expect(loginPage.usernameInput).not.toHaveAttribute('aria-invalid', 'true');
    });

    await test.step('Type special characters into password field', async () => {
      await loginPage.fill(loginPage.passwordInput, loginData.specialCharCredentials.passwordWithSpecialChars);
    });

    await test.step('Verify password field accepted special characters and shows no inline error', async () => {
      await expect(loginPage.passwordInput).toHaveValue(loginData.specialCharCredentials.passwordWithSpecialChars);
      await loginPage.passwordInput.press('Tab');
      await expect(loginPage.passwordInput).not.toHaveAttribute('aria-invalid', 'true');
    });

    await test.step('Submit form and verify it is not blocked by format validation', async () => {
      await loginPage.click(loginPage.loginButton);
      await loginPage.verifyErrorMessage();
    });
  });

  test('TC008: Password field should enforce a minimum of 8 characters', async ({ loginPage }) => {
    await test.step('Go to application URL', async () => {
      await loginPage.navigateToLoginPage();
    });

    await test.step('Verify password field has minlength attribute set to 8', async () => {
      await expect(loginPage.passwordInput).toHaveAttribute('minlength', '8');
    });

    await test.step('Enter username and a password shorter than 8 characters', async () => {
      await loginPage.fill(loginPage.usernameInput, loginData.shortPasswordCredentials.username);
      await loginPage.fill(loginPage.passwordInput, loginData.shortPasswordCredentials.password);
    });

    await test.step('Blur password field and verify inline validation error appears', async () => {
      await loginPage.passwordInput.press('Tab');
      await expect(loginPage.passwordInput).toHaveAttribute('aria-invalid', 'true');
    });

    await test.step('Submit form and verify error is displayed', async () => {
      await loginPage.click(loginPage.loginButton);
      await loginPage.verifyErrorMessage();
    });
  });

  test('TC009: Username field should accept spaces as input', async ({ loginPage }) => {
    await test.step('Go to application URL', async () => {
      await loginPage.navigateToLoginPage();
    });

    await test.step('Type spaces into username field', async () => {
      await loginPage.fill(loginPage.usernameInput, loginData.spacesCredentials.usernameWithSpaces);
    });

    await test.step('Verify username field accepted the spaces', async () => {
      await expect(loginPage.usernameInput).toHaveValue(loginData.spacesCredentials.usernameWithSpaces);
    });
  });

  test('TC010: Password field should accept spaces as input', async ({ loginPage }) => {
    await test.step('Go to application URL', async () => {
      await loginPage.navigateToLoginPage();
    });

    await test.step('Type spaces into password field', async () => {
      await loginPage.fill(loginPage.passwordInput, loginData.spacesCredentials.passwordWithSpaces);
    });

    await test.step('Verify password field accepted the spaces', async () => {
      await expect(loginPage.passwordInput).toHaveValue(loginData.spacesCredentials.passwordWithSpaces);
    });
  });

  test('TC011: Should be case-sensitive — uppercase username should fail login', async ({ loginPage }) => {
    await test.step('Go to application URL', async () => {
      await loginPage.navigateToLoginPage();
    });

    await test.step('Enter uppercase username with valid password', async () => {
      const { password } = getEnvData(loginData.validCredentials);
      await loginPage.fill(loginPage.usernameInput, loginData.caseVariants.uppercaseUsername);
      await loginPage.fill(loginPage.passwordInput, password);
    });

    await test.step('Click Login button', async () => {
      await loginPage.click(loginPage.loginButton);
    });

    await test.step('Verify error is displayed for wrong case username', async () => {
      await loginPage.verifyErrorMessage();
    });
  });

  test('TC012: Should be case-sensitive — uppercase password should fail login', async ({ loginPage }) => {
    await test.step('Go to application URL', async () => {
      await loginPage.navigateToLoginPage();
    });

    await test.step('Enter valid username with uppercase password', async () => {
      const { username } = getEnvData(loginData.validCredentials);
      await loginPage.fill(loginPage.usernameInput, username);
      await loginPage.fill(loginPage.passwordInput, loginData.caseVariants.uppercasePassword);
    });

    await test.step('Click Login button', async () => {
      await loginPage.click(loginPage.loginButton);
    });

    await test.step('Verify error is displayed for wrong case password', async () => {
      await loginPage.verifyErrorMessage();
    });
  });

  test('TC013: Should be case-sensitive — mixed case username should fail login', async ({ loginPage }) => {
    await test.step('Go to application URL', async () => {
      await loginPage.navigateToLoginPage();
    });

    await test.step('Enter mixed-case username with valid password', async () => {
      const { password } = getEnvData(loginData.validCredentials);
      await loginPage.fill(loginPage.usernameInput, loginData.caseVariants.mixedCaseUsername);
      await loginPage.fill(loginPage.passwordInput, password);
    });

    await test.step('Click Login button', async () => {
      await loginPage.click(loginPage.loginButton);
    });

    await test.step('Verify error is displayed for mixed case username', async () => {
      await loginPage.verifyErrorMessage();
    });
  });

  test('TC014: Should maintain active session after browser back and forward navigation', async ({ loginPage, page }) => {
    await test.step('Navigate to login page and sign in with valid credentials', async () => {
      await loginPage.navigateToLoginPage();
      await loginPage.verifyLoginPageLoaded();
      const { username, password } = getEnvData(loginData.validCredentials);
      await loginPage.login(username, password);
    });

    await test.step('Navigate to a protected page (/admin/users)', async () => {
      await page.goto('/admin/users');
      await page.waitForLoadState('load', { timeout: 15000 });
      await expect(page).toHaveURL(/.*\/admin\/users/);
    });

    await test.step('Press browser Back button', async () => {
      await page.goBack();
      await page.waitForLoadState('load', { timeout: 15000 });
    });

    await test.step('Verify session is still active — login form is not shown after going back', async () => {
      await expect(loginPage.usernameInput).not.toBeVisible();
    });

    await test.step('Press browser Forward button', async () => {
      await page.goForward();
      await page.waitForLoadState('load', { timeout: 15000 });
    });

    await test.step('Verify session is still active — back on protected page and login form is not shown', async () => {
      await expect(page).toHaveURL(/.*\/admin\/users/);
      await expect(loginPage.usernameInput).not.toBeVisible();
    });
  });

  test('TC015: Should enforce username case sensitivity — wrong case rejected, correct case accepted', async ({ loginPage, page }) => {
    await test.step('Navigate to login page', async () => {
      await loginPage.navigateToLoginPage();
    });

    await test.step('Enter uppercase username with the valid password and submit', async () => {
      const { password } = getEnvData(loginData.validCredentials);
      await loginPage.fill(loginPage.usernameInput, loginData.caseVariants.uppercaseUsername);
      await loginPage.fill(loginPage.passwordInput, password);
      await loginPage.click(loginPage.loginButton);
    });

    await test.step('Verify login fails — uppercase username is not accepted', async () => {
      await loginPage.verifyErrorMessage();
    });

    await test.step('Navigate to login page again for a fresh attempt', async () => {
      await loginPage.navigateToLoginPage();
      await loginPage.verifyLoginPageLoaded();
    });

    await test.step('Enter the correctly-cased username with the valid password and submit', async () => {
      const { username, password } = getEnvData(loginData.validCredentials);
      await loginPage.fill(loginPage.usernameInput, username);
      await loginPage.fill(loginPage.passwordInput, password);
      await loginPage.click(loginPage.loginButton);
      await page.waitForLoadState('networkidle', { timeout: 15000 });
    });

    await test.step('Verify login succeeds — correct case username is accepted and login form is gone', async () => {
      await expect(loginPage.usernameInput).not.toBeVisible();
      await expect(page).toHaveTitle('Bipros EPPM', { timeout: 15000 });
    });
  });

  test('TC016: LGN-POS-002: Should persist session when Remember Me is enabled', async () => {
    test.fixme();
    // TODO: Check Remember Me checkbox, login, close and reopen browser, verify still logged in
  });

  test('TC017: LGN-POS-003: Should log out and redirect to the login page', async ({ loginPage, page }) => {
    await test.step('Login with valid credentials', async () => {
      await loginPage.navigateToLoginPage();
      const { username, password } = getEnvData(loginData.validCredentials);
      await loginPage.login(username, password);
      await page.waitForLoadState('networkidle', { timeout: 15000 });
    });

    await test.step('Trigger logout and verify login page is shown', async () => {
      const logout = page
        .getByRole('button', { name: /logout|sign out/i })
        .or(page.locator('[data-testid*="logout"]'))
        .or(page.getByText(/log\s?out|sign\s?out/i).first());
      await logout.first().click();
      await loginPage.verifyLoginPageLoaded();
    });
  });

  test('TC018: LGN-NEG-009: Should not execute XSS script injected in the username field', async ({ loginPage, page }) => {
    await test.step('Enter XSS payload in the username field', async () => {
      await loginPage.navigateToLoginPage();
      await loginPage.fill(loginPage.usernameInput, "<script>alert('xss')</script>");
      await loginPage.fill(loginPage.passwordInput, 'anyPassword');
    });

    await test.step('Submit and verify no alert dialog fires', async () => {
      let alertFired = false;
      page.on('dialog', async dialog => { alertFired = true; await dialog.dismiss(); });
      await loginPage.click(loginPage.loginButton);
      await page.waitForTimeout(1500);
      expect(alertFired).toBe(false);
    });
  });

  test('TC019: LGN-NEG-010: Should lock the account after repeated failed login attempts', async () => {
    test.fixme();
    // TODO: Requires brute-force lockout policy configured in the test environment
  });

  test('TC020: LGN-INT-011: Should redirect to the originally requested page after login', async () => {
    test.fixme();
    // TODO: Navigate to a protected route while unauthenticated, complete login, verify redirect back
  });

  test('TC021: LGN-INT-012: Should force re-login when the session expires', async () => {
    test.fixme();
    // TODO: Requires session timeout config; invalidate the session token and verify redirect to login
  });

  test('TC022: LGN-INT-013: Should redirect to a role-appropriate page after login', async () => {
    test.fixme();
    // TODO: Requires multiple test accounts with different roles (admin, viewer, etc.)
  });
});
