// user.unique.ts
import { faker } from "@faker-js/faker";

export function uniqueFields() {
  return {
    email: () => `auto_${Date.now()}@test.com`,
    userName: faker.internet.username(),
    firstName: faker.person.firstName(),
    lastName: faker.person.lastName(),
  };
}
