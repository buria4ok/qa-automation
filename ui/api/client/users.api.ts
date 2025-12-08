import { ApiClient } from "./apiClient";
import { User } from "../../entities/users/user.types";

type CreateUserApiPayload = {
  email: string;
  password: string;
  firstname: string;
  lastname: string;
};

type CreateUserResponse = {
  id: string;
  email: string;
};

export class UsersApi extends ApiClient {
    
  async create(user: User): Promise<CreateUserResponse> {
    const payload: CreateUserApiPayload = {
      email: user.email,
      password: user.password,
      firstname: user.firstName,
      lastname: user.lastName,
    };

    return this.post<CreateUserResponse>("/api/users", payload);
  }
}
