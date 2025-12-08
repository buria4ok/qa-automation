// ui/api/client/auth.api.ts
import { User } from "entities/users/user.types";
import { ApiClient } from "./apiClient";

export class AuthApi extends ApiClient {

  async login(user: User): Promise<void> {
    await this.post("/api/auth/login", {
      email: user.email,
      password: user.password,
    });
  }
}
