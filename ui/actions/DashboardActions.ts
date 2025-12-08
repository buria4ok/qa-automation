import { expect, Page } from "@playwright/test";
import { BaseActions } from "./BaseActions";
import { DashboardPage } from "../pages/DashboardPage";

export class DashboardActions extends BaseActions {
  private readonly dashboard: DashboardPage;

  constructor(page: Page) {
    super(page);
    this.dashboard = new DashboardPage(page);
  }

  async openAndVerify() {
    await this.dashboard.open();
    await expect(this.dashboard.lightWidget).toBeVisible();
    await expect(this.dashboard.widgetTitle("Roller Shades")).toBeVisible();
  }
}
