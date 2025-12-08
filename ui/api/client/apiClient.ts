// ui/api/client/apiClient.ts
import { APIRequestContext } from "@playwright/test";

export abstract class ApiClient {
  protected readonly request: APIRequestContext;

  constructor(request: APIRequestContext) {
    this.request = request;
  }

  protected async get<T>(url: string) {
    const response = await this.request.get(url);
    return response.json() as Promise<T>;
  }

  protected async post<T>(url: string, data: unknown) {
    const response = await this.request.post(url, { data });
    return response.json() as Promise<T>;
  }
}
