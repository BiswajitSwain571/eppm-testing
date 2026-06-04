import { mergeTests } from '@playwright/test';
import { test as permitsTest, expect } from './permits.fixture';
import { test as workflowReferenceTest } from './workflow-reference.fixture';

export const test = mergeTests(
  permitsTest,
  workflowReferenceTest,
);

export { expect };
