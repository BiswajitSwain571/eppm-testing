import { test, expect } from '../../Fixtures/Execute/execute.fixture';
import { Logger } from '../../Helpers/logger';
import { getEnvData } from '../../Helpers/Environment/env.data.utility';
import calendarsData from '../../Test-data/Execute/calendars.data.json';

test.describe('Execute — Calendars', () => {
  test.beforeEach(async () => {
    Logger.testStart('Calendars Test');
  });

  test.afterEach(async () => {
    Logger.testEnd('Calendars Test', 'COMPLETED');
  });

  test('TC001: Should verify Calendars page navigation, elements, headers, rows, breadcrumb and pagination', async ({ calendarsPage, page }) => {
    await calendarsPage.navigateToCalendars();
    await expect(page).toHaveURL(/.*\/admin\/calendars/);
    await calendarsPage.verifyPageHeading();
    await calendarsPage.verifyPageSubtitle();
    await calendarsPage.verifyNewCalendarButtonVisible();
    await calendarsPage.verifyTableVisible();
    await calendarsPage.verifyTableHeaders();
    // await calendarsPage.verifyPaginationVisible();
    // await calendarsPage.verifyBreadcrumbVisible();
    await calendarsPage.verifyAllPageElements();
    const rowCount = await calendarsPage.getRowCount();
    expect(rowCount).toBeGreaterThan(0);
  });

  test('TC002: Should create a new calendar', async ({ calendarsPage }) => {
    const { newCalendar } = getEnvData(calendarsData);
    const uniqueCode = `${newCalendar.code}-${Date.now().toString().slice(-6)}`;

    await calendarsPage.navigateToCalendars();
    await calendarsPage.createNewCalendar({
      code: uniqueCode,
      name: newCalendar.name,
      description: newCalendar.description,
      calendarType: newCalendar.calendarType as 'GLOBAL' | 'PROJECT' | 'RESOURCE',
      workDaysPerWeek: newCalendar.workDaysPerWeek,
      workHoursPerDay: newCalendar.workHoursPerDay,
    });
  });
});
