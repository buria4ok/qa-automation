import { test as base, expect } from "@playwright/test";

/**
 * ЄДИНА базова точка Playwright
 * Усі інші fixtures будуть розширювати ЦЕ
 */
export const test = base;
export { expect };
