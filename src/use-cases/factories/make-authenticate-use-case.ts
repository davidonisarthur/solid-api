import { TypeOrmUsersRepository } from "../../repositories/typeorm/users-repository";
import { AuthenticateUseCase } from "../authenticate";

export function makeAuthenticateUseCase() {
  const usersRepository = new TypeOrmUsersRepository();

  return new AuthenticateUseCase(usersRepository);
}
