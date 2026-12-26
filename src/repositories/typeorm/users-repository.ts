import { AppDataSource } from "../../database/data-source";
import { User } from "../../database/entities/user.entity";
import type {
  CreateUserData,
  UsersRepository,
} from "../users-repository-interfaces";

export class TypeOrmUsersRepository implements UsersRepository {
  private repository = AppDataSource.getRepository(User);

  async findById(id: string) {
    return this.repository.findOneBy({ id });
  }

  async findByEmail(email: string) {
    return this.repository.findOneBy({ email });
  }

  async create(data: CreateUserData) {
    return this.repository.save(data);
  }
}
