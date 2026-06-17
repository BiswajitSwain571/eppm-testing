import { test, expect } from '../../Fixtures/API/api.fixture';
import { ApiResponseHelper } from '../../Helpers/api/api.response.helper';
import { Logger } from '../../Helpers/logger';
import { getEnvData } from '../../Helpers/Environment/env.data.utility';
import { HelperUtils } from '../../Helpers/utils/helper.utils';
import usersData from '../../Test-data/API/users.data.json';

// Builds a unique user payload per test run to avoid username/email conflicts
function buildNewUser() {
  const base = getEnvData(usersData.createUser);
  const suffix = HelperUtils.generateRandomString(6).toLowerCase();
  return {
    ...base,
    username: `api.test.${suffix}`,
    email: `api.test.${suffix}@example.com`,
  };
}

test.describe('API — Users', () => {
  test.afterEach(async ({}, testInfo) => {
    Logger.testEnd(testInfo.title, testInfo.status?.toUpperCase() ?? 'COMPLETED');
  });

  // ─── Read ────────────────────────────────────────────────────────────────────

  test('TC-API-USR-001: GET /users returns 200 and an array of users', async ({ apiClient }) => {
    Logger.testStart('TC-API-USR-001: List users');

    await test.step('Send GET /users with auth token', async () => {
      const response = await apiClient.get('/users');
      await ApiResponseHelper.assertStatus(response, 200);
      const body = await ApiResponseHelper.assertJsonBody(response);
      ApiResponseHelper.assertIsArray(body);
    });
  });

  test('TC-API-USR-002: GET /users without token returns 401', async ({ unauthApiClient }) => {
    Logger.testStart('TC-API-USR-002: List users without auth');

    await test.step('Send GET /users with no Authorization header', async () => {
      const response = await unauthApiClient.get('/users');
      await ApiResponseHelper.assertStatus(response, 401);
    });
  });

  // ─── Create ──────────────────────────────────────────────────────────────────

  test('TC-API-USR-003: POST /users creates a new user and returns 201', async ({ apiClient }) => {
    Logger.testStart('TC-API-USR-003: Create user');
    const newUser = buildNewUser();
    let createdId: string | undefined;

    await test.step('Send POST /users with valid payload', async () => {
      const response = await apiClient.post('/users', newUser);
      await ApiResponseHelper.assertStatus(response, 201);
      const body = (await ApiResponseHelper.assertJsonBody(response)) as Record<string, unknown>;
      ApiResponseHelper.assertHasKey(body, 'id');
      createdId = String(body.id);
    });

    await test.step('Clean up — delete created user', async () => {
      if (createdId) {
        await apiClient.delete(`/users/${createdId}`);
      }
    });
  });

  test('TC-API-USR-004: POST /users without token returns 401', async ({ unauthApiClient }) => {
    Logger.testStart('TC-API-USR-004: Create user without auth');

    await test.step('Send POST /users without Authorization header', async () => {
      const response = await unauthApiClient.post('/users', buildNewUser());
      await ApiResponseHelper.assertStatus(response, 401);
    });
  });

  // ─── Read single ─────────────────────────────────────────────────────────────

  test('TC-API-USR-005: GET /users/:id returns the specific user', async ({ apiClient }) => {
    Logger.testStart('TC-API-USR-005: Get user by ID');
    let createdId: string | undefined;

    await test.step('Create a user to fetch', async () => {
      const res = await apiClient.post('/users', buildNewUser());
      const body = (await res.json()) as Record<string, unknown>;
      createdId = String(body.id);
    });

    await test.step('Send GET /users/:id', async () => {
      const response = await apiClient.get(`/users/${createdId}`);
      await ApiResponseHelper.assertStatus(response, 200);
      const body = (await ApiResponseHelper.assertJsonBody(response)) as Record<string, unknown>;
      ApiResponseHelper.assertHasKey(body, 'id');
    });

    await test.step('Clean up — delete created user', async () => {
      if (createdId) {
        await apiClient.delete(`/users/${createdId}`);
      }
    });
  });

  test('TC-API-USR-006: GET /users/:id with non-existent ID returns 404', async ({ apiClient }) => {
    Logger.testStart('TC-API-USR-006: Get user with invalid ID');

    await test.step('Send GET /users/999999 for a non-existent user', async () => {
      const response = await apiClient.get('/users/999999');
      await ApiResponseHelper.assertStatus(response, 404);
    });
  });

  // ─── Update ──────────────────────────────────────────────────────────────────

  test('TC-API-USR-007: PUT /users/:id updates the user and returns 200', async ({ apiClient }) => {
    Logger.testStart('TC-API-USR-007: Update user');
    const updatePayload = getEnvData(usersData.updateUser);
    let createdId: string | undefined;

    await test.step('Create a user to update', async () => {
      const res = await apiClient.post('/users', buildNewUser());
      const body = (await res.json()) as Record<string, unknown>;
      createdId = String(body.id);
    });

    await test.step('Send PUT /users/:id with updated fields', async () => {
      const response = await apiClient.put(`/users/${createdId}`, updatePayload);
      await ApiResponseHelper.assertStatus(response, 200);
      const body = (await ApiResponseHelper.assertJsonBody(response)) as Record<string, unknown>;
      ApiResponseHelper.assertFieldEquals(body, 'firstName', updatePayload.firstName);
    });

    await test.step('Clean up — delete updated user', async () => {
      if (createdId) {
        await apiClient.delete(`/users/${createdId}`);
      }
    });
  });

  test('TC-API-USR-008: PUT /users/:id without token returns 401', async ({ apiClient, unauthApiClient }) => {
    Logger.testStart('TC-API-USR-008: Update user without auth');
    let createdId: string | undefined;

    await test.step('Create a user via authenticated client', async () => {
      const res = await apiClient.post('/users', buildNewUser());
      const body = (await res.json()) as Record<string, unknown>;
      createdId = String(body.id);
    });

    await test.step('Attempt PUT without Authorization header', async () => {
      const response = await unauthApiClient.put(`/users/${createdId}`, getEnvData(usersData.updateUser));
      await ApiResponseHelper.assertStatus(response, 401);
    });

    await test.step('Clean up — delete created user', async () => {
      if (createdId) {
        await apiClient.delete(`/users/${createdId}`);
      }
    });
  });

  // ─── Delete ──────────────────────────────────────────────────────────────────

  test('TC-API-USR-009: DELETE /users/:id removes the user and returns 200 or 204', async ({ apiClient }) => {
    Logger.testStart('TC-API-USR-009: Delete user');
    let createdId: string | undefined;

    await test.step('Create a user to delete', async () => {
      const res = await apiClient.post('/users', buildNewUser());
      const body = (await res.json()) as Record<string, unknown>;
      createdId = String(body.id);
    });

    await test.step('Send DELETE /users/:id', async () => {
      const response = await apiClient.delete(`/users/${createdId}`);
      expect([200, 204], `Expected 200 or 204, got ${response.status()}`).toContain(response.status());
    });

    await test.step('Verify user no longer exists via GET /users/:id', async () => {
      const response = await apiClient.get(`/users/${createdId}`);
      await ApiResponseHelper.assertStatus(response, 404);
    });
  });

  test('TC-API-USR-010: DELETE /users/:id without token returns 401', async ({ apiClient, unauthApiClient }) => {
    Logger.testStart('TC-API-USR-010: Delete user without auth');
    let createdId: string | undefined;

    await test.step('Create a user via authenticated client', async () => {
      const res = await apiClient.post('/users', buildNewUser());
      const body = (await res.json()) as Record<string, unknown>;
      createdId = String(body.id);
    });

    await test.step('Attempt DELETE without Authorization header', async () => {
      const response = await unauthApiClient.delete(`/users/${createdId}`);
      await ApiResponseHelper.assertStatus(response, 401);
    });

    await test.step('Clean up — delete created user via authenticated client', async () => {
      if (createdId) {
        await apiClient.delete(`/users/${createdId}`);
      }
    });
  });
});
