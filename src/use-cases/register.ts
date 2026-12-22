import { hash } from "bcryptjs";
import { AppDataSource } from "../database/data-source";
import { User } from "../database/entities/user.entity";

interface RegisterUseCaseRequest {
  name: string;
  email: string;
  password: string;
}

export async function registerUseCase({
  name,
  email,
  password,
}: RegisterUseCaseRequest) {
  const userRepository = AppDataSource.getRepository(User);

  const userWithSameEmail = await userRepository.existsBy({ email });

  if (userWithSameEmail) {
    throw new Error("E-mail already exists!");
  }

  const passwordHash = await hash(password, 6);

  await userRepository.save({ name, email, passwordHash });
}
