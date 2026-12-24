import type { User } from "@/database/entities/user.entity";
import type {
  CreateUserData,
  UsersRepository,
} from "../users-repository-interfaces";

export class InMemoryUsersRepository implements UsersRepository {
  private users: User[] = [];

  async findByEmail(email: string) {
    return this.users.find((user) => user.email === email) ?? null;
  }

  async create(data: CreateUserData) {
    const user: User = {
      id: crypto.randomUUID(),
      ...data,
      createdAt: new Date(),
      checkIns: [],
    };

    this.users.push(user);

    return user;
  }
}
