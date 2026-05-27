import { mergeTests } from '@playwright/test';
import { test as overviewTest, expect } from './project-overview.fixture';
import { test as wbsTest } from './project-wbs.fixture';
import { test as activitiesTest } from './project-activities.fixture';
import { test as resourcesTest } from './project-resources.fixture';
import { test as ganttTest } from './project-gantt.fixture';
import { test as networkTest } from './project-network.fixture';
import { test as baselinesTest } from './project-baselines.fixture';
import { test as costsTest } from './project-costs.fixture';
import { test as evmTest } from './project-evm.fixture';
import { test as periodPerformanceTest } from './project-period-performance.fixture';
import { test as costAccountsTest } from './project-cost-accounts.fixture';
import { test as dprTest } from './project-dpr.fixture';
import { test as dailyOutputsTest } from './project-daily-outputs.fixture';
import { test as capacityUtilTest } from './project-capacity-util.fixture';
import { test as risksTest } from './project-risks.fixture';
import { test as contractsTest } from './project-contracts.fixture';
import { test as documentsTest } from './project-documents.fixture';
import { test as gisTest } from './project-gis.fixture';
import { test as masterDataTest } from './project-master-data.fixture';
import { test as dbsTest } from './project-dbs.fixture';
import { test as boqTest } from './project-boq.fixture';
import { test as generalExpensesTest } from './project-general-expenses.fixture';

export const test = mergeTests(
  overviewTest,
  wbsTest,
  activitiesTest,
  resourcesTest,
  ganttTest,
  networkTest,
  baselinesTest,
  costsTest,
  evmTest,
  periodPerformanceTest,
  costAccountsTest,
  dprTest,
  dbsTest,
  dailyOutputsTest,
  capacityUtilTest,
  risksTest,
  contractsTest,
  documentsTest,
  gisTest,
  masterDataTest,
  boqTest,
  generalExpensesTest,
);

export { expect };
