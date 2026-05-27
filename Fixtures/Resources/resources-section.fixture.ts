import { mergeTests } from '@playwright/test';
import { test as resourceTypesTest } from './resource-types.fixture';
import { test as resourceRolesTest } from './resource-roles.fixture';
import { test as resourcesTest } from './resources.fixture';

export const test = mergeTests(
  resourceTypesTest,
  resourceRolesTest,
  resourcesTest,
);

export { expect } from '@playwright/test';
