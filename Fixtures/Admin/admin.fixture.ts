import { mergeTests } from '@playwright/test';
import { test as usersTest, expect } from './users.fixture';
import { test as profilesTest } from './profiles.fixture';
import { test as organisationsTest } from './organisations.fixture';
import { test as costAccountsTest } from './cost-accounts.fixture';
import { test as userAccessTest } from './user-access.fixture';
import { test as riskLibraryTest } from './risk-library.fixture';
import { test as riskCategoriesTest } from './risk-categories.fixture';
import { test as riskScoringMatrixTest } from './risk-scoring-matrix.fixture';
import { test as wbsTemplatesTest } from './wbs-templates.fixture';
import { test as productivityNormsTest } from './productivity-norms.fixture';
import { test as unitRateMasterTest } from './unit-rate-master.fixture';
import { test as integrationsTest } from './integrations.fixture';
import { test as udfTest } from './udf.fixture';
import { test as settingsTest } from './settings.fixture';
import { test as hdsLibraryTest } from './hds-library.fixture';

export const test = mergeTests(
  usersTest,
  profilesTest,
  organisationsTest,
  costAccountsTest,
  userAccessTest,
  riskLibraryTest,
  riskCategoriesTest,
  riskScoringMatrixTest,
  wbsTemplatesTest,
  productivityNormsTest,
  unitRateMasterTest,
  integrationsTest,
  udfTest,
  settingsTest,
  hdsLibraryTest,
);

export { expect };
