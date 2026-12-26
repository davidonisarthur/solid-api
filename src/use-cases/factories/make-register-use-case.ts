import { TypeOrmUsersRepository } from "../../repositories/typeorm/users-repository";
import { RegisterUseCase } from "../register";

export function makeRegisterUseCase() {
  const usersRepository = new TypeOrmUsersRepository();

  return new RegisterUseCase(usersRepository);
}
