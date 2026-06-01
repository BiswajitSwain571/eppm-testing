import { test, expect } from '../../Fixtures/Plan/plan.fixture';
import { Logger } from '../../Helpers/logger';
test.describe('Plan — Portfolios', () => {
  test.beforeEach(async () => {
    Logger.testStart('Portfolios Test');
  });

  test.afterEach(async () => {
    Logger.testEnd('Portfolios Test', 'COMPLETED');
  });

  test('TC001: Should navigate to Portfolios page and verify URL', async ({ portfoliosPage, page }) => {
    await test.step('Navigate to Portfolios page', async () => {
      await portfoliosPage.navigateToPortfolios();
    });

    await test.step('Verify URL contains /portfolios', async () => {
      await expect(page).toHaveURL(/.*\/portfolios/);
    });
  });

  test('TC002: Should display correct page heading on Portfolios', async ({ portfoliosPage }) => {
    await test.step('Navigate to Portfolios page', async () => {
      await portfoliosPage.navigateToPortfolios();
    });

    await test.step('Verify page heading is "Portfolios"', async () => {
      await portfoliosPage.verifyPageHeading();
    });
  });

  test('TC003: Should display correct subtitle on Portfolios page', async ({ portfoliosPage }) => {
    await test.step('Navigate to Portfolios page', async () => {
      await portfoliosPage.navigateToPortfolios();
    });

    await test.step('Verify subtitle contains "Group related projects into portfolios"', async () => {
      await portfoliosPage.verifyPageSubtitle();
    });
  });

  test('TC004: Should display the New Portfolio button', async ({ portfoliosPage }) => {
    await test.step('Navigate to Portfolios page', async () => {
      await portfoliosPage.navigateToPortfolios();
    });

    await test.step('Verify New Portfolio button is visible', async () => {
      await portfoliosPage.verifyNewPortfolioButtonVisible();
    });
  });

  test('TC005: Should display at least one portfolio card', async ({ portfoliosPage }) => {
    await test.step('Navigate to Portfolios page', async () => {
      await portfoliosPage.navigateToPortfolios();
    });

    await test.step('Verify portfolio cards are visible', async () => {
      await portfoliosPage.verifyPortfolioCardsVisible();
    });

    await test.step('Verify portfolio count is greater than zero', async () => {
      const count = await portfoliosPage.getPortfolioCount();
      expect(count).toBeGreaterThan(0);
    });
  });

  test('TC006: Should verify all Portfolios page elements are present', async ({ portfoliosPage }) => {
    await test.step('Navigate to Portfolios page', async () => {
      await portfoliosPage.navigateToPortfolios();
    });

    await test.step('Verify all page elements: heading, subtitle, New Portfolio button, and portfolio cards', async () => {
      await portfoliosPage.verifyAllPageElements();
    });
  });
});
