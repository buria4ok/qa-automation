import { mergeTests, expect } from "@playwright/test";
import { uiFixture } from "./ui.fixture";
import { apiFixture } from "./api.fixture";

export const test = mergeTests(uiFixture, apiFixture);
export { expect };
