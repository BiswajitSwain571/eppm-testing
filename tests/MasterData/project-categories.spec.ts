import { test, expect } from '../../Fixtures/MasterData/project-categories.fixture';
import { Logger } from '../../Helpers/logger';
import { getEnvData } from '../../Helpers/Environment/env.data.utility';
import loginData from '../../Test-data/Login/login.data.json';
import projectCategoriesData from '../../Test-data/MasterData/project-categories.data.json';

test.describe('Master Data — Project Categories', () => {
  test.beforeEach(async ({ loginPage, page }) => {
    Logger.testStart('Project Categories Test');
    await loginPage.navigateToLoginPage();
    await loginPage.verifyLoginPageLoaded();
    const { username, password } = getEnvData(loginData.validCredentials);
    await loginPage.login(username, password);
    await page.waitForLoadState('networkidle', { timeout: 15000 });
  });

  test.afterEach(async () => {
    Logger.testEnd('Project Categories Test', 'COMPLETED');
  });

  test('TC001: Should navigate to Project Categories page and verify all page elements', async ({ projectCategoriesPage, page }) => {
    await projectCategoriesPage.navigateToProjectCategories();
    await expect(page).toHaveURL(/.*\/admin\/project-categories/);
    await projectCategoriesPage.verifyPageHeading();
    await projectCategoriesPage.verifyPageSubtitle();
    await projectCategoriesPage.verifyNewCategoryButtonVisible();
    await projectCategoriesPage.verifyBreadcrumbVisible();
    await projectCategoriesPage.verifyAllPageElements();
  });

  test('TC002: Should open the New Category form when New Category is clicked', async ({ projectCategoriesPage }) => {
    await projectCategoriesPage.navigateToProjectCategories();
    await projectCategoriesPage.clickNewCategory();
    await projectCategoriesPage.verifyFormOpen();
  });

  test('TC003: Should close the New Category form when Cancel is clicked', async ({ projectCategoriesPage }) => {
    await projectCategoriesPage.navigateToProjectCategories();
    await projectCategoriesPage.clickNewCategory();
    await projectCategoriesPage.verifyFormOpen();
    await projectCategoriesPage.cancelCategoryForm();
    await projectCategoriesPage.verifyFormClosed();
  });

  test('TC004: Should create a new project category', async ({ projectCategoriesPage }) => {
    const { newCategory } = getEnvData(projectCategoriesData);
    const uniqueCode = `${newCategory.code}-${Date.now().toString().slice(-6)}`;

    await projectCategoriesPage.navigateToProjectCategories();
    await projectCategoriesPage.createCategory({
      code: uniqueCode,
      name: newCategory.name,
      description: newCategory.description,
      sortOrder: newCategory.sortOrder,
    });
    await projectCategoriesPage.verifyCategoryCardVisible(uniqueCode);
  });

  test('TC005: Should edit a project category name', async ({ projectCategoriesPage }) => {
    const { newCategory } = getEnvData(projectCategoriesData);
    const uniqueCode = `${newCategory.code}-${Date.now().toString().slice(-6)}`;

    await projectCategoriesPage.navigateToProjectCategories();
    await projectCategoriesPage.createCategory({
      code: uniqueCode,
      name: newCategory.name,
      description: newCategory.description,
    });
    await projectCategoriesPage.verifyCategoryCardVisible(uniqueCode);
    await projectCategoriesPage.editCategory(uniqueCode, { name: newCategory.updatedName });
    await projectCategoriesPage.verifyCategoryCardVisible(newCategory.updatedName);
  });

  test('TC006: Should delete a project category', async ({ projectCategoriesPage }) => {
    const { newCategory } = getEnvData(projectCategoriesData);
    const uniqueCode = `${newCategory.code}-${Date.now().toString().slice(-6)}`;

    await projectCategoriesPage.navigateToProjectCategories();
    await projectCategoriesPage.createCategory({
      code: uniqueCode,
      name: newCategory.name,
      description: newCategory.description,
    });
    await projectCategoriesPage.verifyCategoryCardVisible(uniqueCode);
    await projectCategoriesPage.deleteCategory(uniqueCode);
    await projectCategoriesPage.verifyCategoryCardNotVisible(uniqueCode);
  });
});
