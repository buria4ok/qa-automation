// user.factory.ts

import { uniqueFields } from "./user.unique.fields";
import { User } from "./user.types";

export const userFactory = {
  createUser(overrides: Partial<User> = {}): User {
    return {
      ...uniqueFields(),
      ...overrides,
    } as User;
  },
};
