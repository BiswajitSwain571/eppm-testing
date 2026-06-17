import { test, expect } from '../../Fixtures/API/api.fixture';
import { ApiResponseHelper } from '../../Helpers/api/api.response.helper';
import { Logger } from '../../Helpers/logger';
import { getEnvData } from '../../Helpers/Environment/env.data.utility';
import authData from '../../Test-data/API/auth.data.json';

test.describe('API — Authentication', () => {
  test.afterEach(async ({}, testInfo) => {
    Logger.testEnd(testInfo.title, testInfo.status?.toUpperCase() ?? 'COMPLETED');
  });

  test('TC-API-AUTH-001: POST /auth/login with valid credentials returns 200 and a token', async ({ unauthApiClient }) => {
    Logger.testStart('TC-API-AUTH-001: Login with valid credentials');
    const { username, password } = getEnvData(authData.validCredentials);

    await test.step('Send POST /auth/login with valid credentials', async () => {
      const response = await unauthApiClient.post('/auth/login', { username, password });
      await ApiResponseHelper.assertStatus(response, 200);
      const body = (await ApiResponseHelper.assertJsonBody(response)) as Record<string, unknown>;
      const hasToken =
        'token' in body || 'accessToken' in body || 'access_token' in body;
      expect(hasToken, 'Response should contain an auth token field').toBe(true);
    });
  });

  test('TC-API-AUTH-002: POST /auth/login with invalid credentials returns 401', async ({ unauthApiClient }) => {
    Logger.testStart('TC-API-AUTH-002: Login with invalid credentials');
    const { username, password } = getEnvData(authData.invalidCredentials);

    await test.step('Send POST /auth/login with wrong credentials', async () => {
      const response = await unauthApiClient.post('/auth/login', { username, password });
      await ApiResponseHelper.assertStatus(response, 401);
    });
  });

  test('TC-API-AUTH-003: POST /auth/login with empty credentials returns 400 or 422', async ({ unauthApiClient }) => {
    Logger.testStart('TC-API-AUTH-003: Login with empty credentials');
    const payload = authData.emptyCredentials;

    await test.step('Send POST /auth/login with empty username and password', async () => {
      const response = await unauthApiClient.post('/auth/login', payload);
      expect(
        [400, 422],
        `Expected 400 or 422, got ${response.status()}`
      ).toContain(response.status());
    });
  });

  test('TC-API-AUTH-004: POST /auth/login with missing password field returns 400 or 422', async ({ unauthApiClient }) => {
    Logger.testStart('TC-API-AUTH-004: Login with missing password');

    await test.step('Send POST /auth/login with only username', async () => {
      const response = await unauthApiClient.post('/auth/login', authData.missingPassword);
      expect(
        [400, 422],
        `Expected 400 or 422, got ${response.status()}`
      ).toContain(response.status());
    });
  });

  test('TC-API-AUTH-005: GET /auth/me with valid token returns user profile', async ({ apiClient }) => {
    Logger.testStart('TC-API-AUTH-005: Get current user profile');

    await test.step('Send GET /auth/me with valid Bearer token', async () => {
      const response = await apiClient.get('/auth/me');
      await ApiResponseHelper.assertStatus(response, 200);
      const body = (await ApiResponseHelper.assertJsonBody(response)) as Record<string, unknown>;
      const hasIdentifier = 'username' in body || 'email' in body || 'id' in body;
      expect(hasIdentifier, 'Profile response should contain username, email, or id').toBe(true);
    });
  });

  test('TC-API-AUTH-006: GET /auth/me without token returns 401', async ({ unauthApiClient }) => {
    Logger.testStart('TC-API-AUTH-006: Get profile without token');

    await test.step('Send GET /auth/me with no Authorization header', async () => {
      const response = await unauthApiClient.get('/auth/me');
      await ApiResponseHelper.assertStatus(response, 401);
    });
  });
});
