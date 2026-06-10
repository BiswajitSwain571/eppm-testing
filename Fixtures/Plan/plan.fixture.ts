import { mergeTests } from '@playwright/test';
import { test as dashboardTest, expect } from './dashboard.fixture';
import { test as portfoliosTest } from './portfolios.fixture';
import { test as projectsTest } from './projects.fixture';
import { test as epsTest } from './eps.fixture';
import { test as obsTest } from './obs.fixture';
import { test as dashboardsTest } from './dashboards.fixture';
import { test as programmeDashboardTest } from './programme-dashboard.fixture';
import { test as projectTabsTest } from './project-tabs.fixture';
import { test as qcTest } from './qc.fixture';

export const test = mergeTests(
  dashboardTest,
  portfoliosTest,
  projectsTest,
  epsTest,
  obsTest,
  dashboardsTest,
  programmeDashboardTest,
  projectTabsTest,
  qcTest,
);

export { expect };
