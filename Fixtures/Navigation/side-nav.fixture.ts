import { test as loginTest, expect } from '../Login/login.fixture';
import { SideNavPage } from '../../Pages/Navigation/side-nav.page';
import { getEnvData } from '../../Helpers/Environment/env.data.utility';
import loginData from '../../Test-data/Login/login.data.json';

// Chains from loginTest → inherits loginPage
// _autoLogin (auto:true) runs before EVERY test that imports from this fixture or any fixture
// chained from it, so specs never need to call login themselves.
export const test = loginTest.extend<{ sideNavPage: SideNavPage; _autoLogin: void }>({
  _autoLogin: [async ({ page, loginPage }, use) => {
    await loginPage.navigateToLoginPage();
    await loginPage.verifyLoginPageLoaded();
    const { username, password } = getEnvData(loginData.validCredentials);
    await loginPage.login(username, password);
    await page.waitForLoadState('networkidle', { timeout: 15000 });
    await use();
  }, { auto: true }],

  sideNavPage: async ({ page }, use) => {
    await use(new SideNavPage(page));
  },
});

export { expect };