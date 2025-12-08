import { test as base } from "@playwright/test";
import { UsersApi, AuthApi } from "../api";

type ApiFixture = {
  api: {
    users: UsersApi;
    auth: AuthApi;
  };
};

export const apiFixture = base.extend<ApiFixture>({
  api: async ({ request }, use) => {
    const api = {
      users: new UsersApi(request),
      auth: new AuthApi(request),
    };
    await use(api);
  },
});
