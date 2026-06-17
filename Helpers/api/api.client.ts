import { APIRequestContext, APIResponse } from '@playwright/test';
import { Logger } from '../logger';

export class ApiClient {
  private request: APIRequestContext;
  private baseUrl: string;
  private authToken: string | null = null;

  constructor(request: APIRequestContext) {
    this.request = request;
    this.baseUrl = process.env.API_URL || 'https://demo.unitysphere.site:4003/api';
  }

  setAuthToken(token: string): void {
    this.authToken = token;
  }

  getAuthToken(): string | null {
    return this.authToken;
  }

  private buildHeaders(extra?: Record<string, string>): Record<string, string> {
    const headers: Record<string, string> = { 'Content-Type': 'application/json', ...extra };
    if (this.authToken) {
      headers['Authorization'] = `Bearer ${this.authToken}`;
    }
    return headers;
  }

  private url(path: string): string {
    return path.startsWith('http') ? path : `${this.baseUrl}${path}`;
  }

  async get(path: string, extraHeaders?: Record<string, string>): Promise<APIResponse> {
    Logger.step(`GET ${this.url(path)}`);
    return this.request.get(this.url(path), { headers: this.buildHeaders(extraHeaders) });
  }

  async post(path: string, data?: unknown, extraHeaders?: Record<string, string>): Promise<APIResponse> {
    Logger.step(`POST ${this.url(path)}`);
    return this.request.post(this.url(path), { data, headers: this.buildHeaders(extraHeaders) });
  }

  async put(path: string, data?: unknown, extraHeaders?: Record<string, string>): Promise<APIResponse> {
    Logger.step(`PUT ${this.url(path)}`);
    return this.request.put(this.url(path), { data, headers: this.buildHeaders(extraHeaders) });
  }

  async patch(path: string, data?: unknown, extraHeaders?: Record<string, string>): Promise<APIResponse> {
    Logger.step(`PATCH ${this.url(path)}`);
    return this.request.patch(this.url(path), { data, headers: this.buildHeaders(extraHeaders) });
  }

  async delete(path: string, extraHeaders?: Record<string, string>): Promise<APIResponse> {
    Logger.step(`DELETE ${this.url(path)}`);
    return this.request.delete(this.url(path), { headers: this.buildHeaders(extraHeaders) });
  }

  async login(username: string, password: string): Promise<string> {
    Logger.step(`Authenticating as: ${username}`);
    const response = await this.request.post(`${this.baseUrl}/auth/login`, {
      data: { username, password },
      headers: { 'Content-Type': 'application/json' },
    });
    if (!response.ok()) {
      throw new Error(`Login failed with status ${response.status()}: ${await response.text()}`);
    }
    const body = (await response.json()) as Record<string, unknown>;
    const token = extractToken(body);
    if (!token) {
      throw new Error(`Auth token not found in login response: ${JSON.stringify(body)}`);
    }
    Logger.info('Authentication successful');
    return token;
  }
}

function extractToken(body: Record<string, unknown>): string | undefined {
  if (typeof body.token === 'string') return body.token;
  if (typeof body.accessToken === 'string') return body.accessToken;
  if (typeof body.access_token === 'string') return body.access_token;
  const data = body.data;
  if (data && typeof data === 'object') {
    const d = data as Record<string, unknown>;
    if (typeof d.token === 'string') return d.token;
  }
  return undefined;
}
