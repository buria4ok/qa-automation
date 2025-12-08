import { test as base } from "./test.base";
import { DashboardActions } from "../actions/DashboardActions";

type UIFixture = {
  ui: {
    dashboard: DashboardActions;
  };
};

export const uiFixture = base.extend<UIFixture>({
  ui: async ({ page }, use) => {
    const ui = { dashboard: new DashboardActions(page) };
    await use(ui);
  },
});
