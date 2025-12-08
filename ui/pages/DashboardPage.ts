import { Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class DashboardPage extends BasePage {
  readonly lightWidget: Locator;
  widgetTitle(name: string): Locator {
    return this.page.locator("ngx-dashboard").getByText(name, { exact: true });
  }

  constructor(page: Page) {
    super(page);

    this.lightWidget = page.locator("ngx-dashboard").getByText("Light", { exact: true });
  }
}
