import { test as base, expect } from '@playwright/test';
import { ApiClient } from '../../Helpers/api/api.client';
import { getEnvData } from '../../Helpers/Environment/env.data.utility';
import loginData from '../../Test-data/Login/login.data.json';

export const test = base.extend<{
  apiClient: ApiClient;
  unauthApiClient: ApiClient;
}>({
  // Authenticated client — logs in and attaches Bearer token automatically
  apiClient: async ({ request }, use) => {
    const client = new ApiClient(request);
    const { username, password } = getEnvData(loginData.validCredentials);
    const token = await client.login(username, password);
    client.setAuthToken(token);
    await use(client);
  },

  // Unauthenticated client — no token; use to verify protected endpoints reject requests
  unauthApiClient: async ({ request }, use) => {
    await use(new ApiClient(request));
  },
});

export { expect };
