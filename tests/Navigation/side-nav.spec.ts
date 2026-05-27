import { test, expect } from '../../Fixtures/Navigation/side-nav.fixture';
import { Logger } from '../../Helpers/logger';
import { getEnvData } from '../../Helpers/Environment/env.data.utility';
import loginData from '../../Test-data/Login/login.data.json';
import navData from '../../Test-data/Navigation/side-nav.data.json';

test.describe('Navigation — Sidebar', () => {
  test.beforeEach(async ({ loginPage, page }) => {
    Logger.testStart('Side Navigation Test');
    await loginPage.navigateToLoginPage();
    await loginPage.verifyLoginPageLoaded();
    const { username, password } = getEnvData(loginData.validCredentials);
    await loginPage.login(username, password);
    await page.waitForLoadState('networkidle', { timeout: 15000 });
  });

  test.afterEach(async () => {
    Logger.testEnd('Side Navigation Test', 'COMPLETED');
  });

  test('TC001: Should display the sidebar and all seven section headers after login', async ({ sideNavPage }) => {
    await test.step('Verify sidebar container is visible', async () => {
      await sideNavPage.verifySidebarVisible();
    });

    await test.step('Verify all seven section headers are visible', async () => {
      await sideNavPage.verifySectionHeadersVisible();
    });
  });

  test('TC002: Should display all PLAN section nav items', async ({ sideNavPage }) => {
    await test.step('Verify PLAN section header is visible', async () => {
      await sideNavPage.verifyNavItemVisible(sideNavPage.planSectionHeader);
    });

    await test.step('Verify Home, Portfolios, Projects, EPS, OBS, Dashboards links are visible', async () => {
      await sideNavPage.verifyNavItemVisible(sideNavPage.dashboardLink);
      await sideNavPage.verifyNavItemVisible(sideNavPage.portfoliosLink);
      await sideNavPage.verifyNavItemVisible(sideNavPage.projectsLink);
      await sideNavPage.verifyNavItemVisible(sideNavPage.epsLink);
      await sideNavPage.verifyNavItemVisible(sideNavPage.obsLink);
      await sideNavPage.verifyNavItemVisible(sideNavPage.dashboardsLink);
    });
  });

  test('TC003: Should display all EXECUTE section nav items', async ({ sideNavPage }) => {
    await test.step('Verify EXECUTE section header is visible', async () => {
      await sideNavPage.verifyNavItemVisible(sideNavPage.executeSectionHeader);
    });

    await test.step('Verify Calendars link is visible', async () => {
      await sideNavPage.verifyNavItemVisible(sideNavPage.calendarsLink);
    });
  });

  test('TC004: Should display all CONTROL section nav items', async ({ sideNavPage }) => {
    await test.step('Verify CONTROL section header is visible', async () => {
      await sideNavPage.verifyNavItemVisible(sideNavPage.controlSectionHeader);
    });

    await test.step('Verify Reports, Analytics links are visible', async () => {
      await sideNavPage.verifyNavItemVisible(sideNavPage.reportsLink);
      await sideNavPage.verifyNavItemVisible(sideNavPage.analyticsLink);
    });
  });

  test('TC005: Should display all HSE & PERMITS section nav items', async ({ sideNavPage }) => {
    await test.step('Verify HSE & Permits section header is visible', async () => {
      await sideNavPage.verifyNavItemVisible(sideNavPage.hsePermitsSectionHeader);
    });

    await test.step('Verify Permits and Workflow Reference links are visible', async () => {
      await sideNavPage.verifyNavItemVisible(sideNavPage.permitsLink);
      await sideNavPage.verifyNavItemVisible(sideNavPage.workflowReferenceLink);
    });
  });

  test('TC006: Should display all RESOURCES section nav items', async ({ sideNavPage }) => {
    await test.step('Verify RESOURCES section header is visible', async () => {
      await sideNavPage.verifyNavItemVisible(sideNavPage.resourcesSectionHeader);
    });

    await test.step('Verify Resource Types, Resource Roles, Resources, Labour Master links are visible', async () => {
      await sideNavPage.verifyNavItemVisible(sideNavPage.resourceTypesLink);
      await sideNavPage.verifyNavItemVisible(sideNavPage.resourceRolesLink);
      await sideNavPage.verifyNavItemVisible(sideNavPage.resourcesLink);
      await sideNavPage.verifyNavItemVisible(sideNavPage.labourMasterLink);
    });
  });

  test('TC007: Should display all MASTER DATA section nav items', async ({ sideNavPage }) => {
    await test.step('Verify MASTER DATA section header is visible', async () => {
      await sideNavPage.verifyNavItemVisible(sideNavPage.masterDataSectionHeader);
    });

    await test.step('Verify all ten Master Data links are visible', async () => {
      await sideNavPage.verifyNavItemVisible(sideNavPage.categoriesLink);
      await sideNavPage.verifyNavItemVisible(sideNavPage.employmentTypesLink);
      await sideNavPage.verifyNavItemVisible(sideNavPage.skillsLink);
      await sideNavPage.verifyNavItemVisible(sideNavPage.skillLevelsLink);
      await sideNavPage.verifyNavItemVisible(sideNavPage.riskLibraryLink);
      await sideNavPage.verifyNavItemVisible(sideNavPage.riskCategoriesLink);
      await sideNavPage.verifyNavItemVisible(sideNavPage.workActivitiesLink);
      await sideNavPage.verifyNavItemVisible(sideNavPage.productivityNormsLink);
      await sideNavPage.verifyNavItemVisible(sideNavPage.projectCategoriesLink);
      await sideNavPage.verifyNavItemVisible(sideNavPage.formulasLink);
    });
  });

  test('TC008: Should display all ADMIN section nav items', async ({ sideNavPage }) => {
    await test.step('Verify ADMIN section header is visible', async () => {
      await sideNavPage.verifyNavItemVisible(sideNavPage.adminSectionHeader);
    });

    await test.step('Verify all eleven Admin links are visible', async () => {
      await sideNavPage.verifyNavItemVisible(sideNavPage.usersLink);
      await sideNavPage.verifyNavItemVisible(sideNavPage.profilesLink);
      await sideNavPage.verifyNavItemVisible(sideNavPage.organisationsLink);
      await sideNavPage.verifyNavItemVisible(sideNavPage.userAccessLink);
      await sideNavPage.verifyNavItemVisible(sideNavPage.riskScoringMatrixLink);
      await sideNavPage.verifyNavItemVisible(sideNavPage.wbsTemplatesLink);
      await sideNavPage.verifyNavItemVisible(sideNavPage.unitRateMasterLink);
      await sideNavPage.verifyNavItemVisible(sideNavPage.costAccountsLink);
      await sideNavPage.verifyNavItemVisible(sideNavPage.integrationsLink);
      await sideNavPage.verifyNavItemVisible(sideNavPage.userDefinedFieldsLink);
      await sideNavPage.verifyNavItemVisible(sideNavPage.settingsLink);
    });
  });

  test('TC009: Should navigate to Portfolios page when clicking sidebar link', async ({ sideNavPage, page }) => {
    await test.step('Click the Portfolios link in the PLAN section', async () => {
      await sideNavPage.clickNavItem(sideNavPage.portfoliosLink);
    });

    await test.step('Verify URL contains /portfolios', async () => {
      await expect(page).toHaveURL(/.*\/portfolios/);
    });
  });

  test('TC010: Should navigate to Projects page when clicking sidebar link', async ({ sideNavPage, page }) => {
    await test.step('Click the Projects link in the PLAN section', async () => {
      await sideNavPage.clickNavItem(sideNavPage.projectsLink);
    });

    await test.step('Verify URL contains /projects', async () => {
      await expect(page).toHaveURL(/.*\/projects/);
    });
  });

  test('TC011: Should navigate to Reports page when clicking sidebar link', async ({ sideNavPage, page }) => {
    await test.step('Click the Reports link in the CONTROL section', async () => {
      await sideNavPage.clickNavItem(sideNavPage.reportsLink);
    });

    await test.step('Verify URL contains /reports', async () => {
      await expect(page).toHaveURL(/.*\/reports/);
    });
  });

  test('TC012: Should navigate to Permits page when clicking sidebar link', async ({ sideNavPage, page }) => {
    await test.step('Click the Permits link in the HSE & Permits section', async () => {
      await sideNavPage.clickNavItem(sideNavPage.permitsLink);
    });

    await test.step('Verify URL contains /permits', async () => {
      await expect(page).toHaveURL(/.*\/permits/);
    });
  });

  test('TC013: Should navigate to Users admin page when clicking sidebar link', async ({ sideNavPage, page }) => {
    await test.step('Click the Users link in the ADMIN section', async () => {
      await sideNavPage.clickNavItem(sideNavPage.usersLink);
    });

    await test.step('Verify URL contains /admin/users', async () => {
      await expect(page).toHaveURL(/.*\/admin\/users/);
    });
  });

  test('TC014: Should navigate to Formulas page when clicking sidebar link', async ({ sideNavPage, page }) => {
    await test.step('Click the Formulas link in the MASTER DATA section', async () => {
      await sideNavPage.clickNavItem(sideNavPage.formulasLink);
    });

    await test.step('Verify URL contains /admin/formulas', async () => {
      await expect(page).toHaveURL(/.*\/admin\/formulas/);
    });
  });

  test('TC015: Should verify all nav items from test data are present in the sidebar', async ({ sideNavPage }) => {
    await test.step('Retrieve all nav item labels visible in the sidebar', async () => {
      await sideNavPage.getAllNavItemTexts();
    });

    await test.step('Verify every label from test data appears in the collected sidebar text', async () => {
      const sections = getEnvData(navData.sections);
      const allTexts = await sideNavPage.getAllNavItemTexts();
      for (const section of sections) {
        for (const item of section.items) {
          expect(allTexts).toContain(item.label);
        }
      }
    });
  });
});
