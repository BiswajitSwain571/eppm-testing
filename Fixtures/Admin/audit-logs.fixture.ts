import { test as sideNavTest, expect } from '../Navigation/side-nav.fixture';
import { AuditLogsPage } from '../../Pages/Admin/audit-logs.page';

export const test = sideNavTest.extend<{ auditLogsPage: AuditLogsPage }>({
  auditLogsPage: async ({ page }, use) => {
    await use(new AuditLogsPage(page));
  },
});

export { expect };
