import { describe, expect, it } from "vitest";
import { hash } from "bcryptjs";
import { InvalidCredentialsError } from "./errors/invalid-credentials-eror";
import { InMemoryUsersRepository } from "@/repositories/in-memory/in-memory-users-repository";
import { AuthenticateUseCase } from "./authenticate";

describe("Register use-case", () => {
  it("should be able to authenticate", async () => {
    const userRepository = new InMemoryUsersRepository();
    const authenticateUseCase = new AuthenticateUseCase(userRepository);

    await userRepository.create({
      name: "John Doe",
      email: "johndoe@example.com",
      passwordHash: await hash("123456", 6),
    });

    const { user } = await authenticateUseCase.execute({
      email: "johndoe@example.com",
      password: "123456",
    });

    expect(user.id).toEqual(expect.any(String));
  });

  it("should not be able to authenticate with wrong password", async () => {
    const userRepository = new InMemoryUsersRepository();
    const authenticateUseCase = new AuthenticateUseCase(userRepository);

    await userRepository.create({
      name: "John Doe",
      email: "johndoe@example.com",
      passwordHash: await hash("123456", 6),
    });

    await expect(() =>
      authenticateUseCase.execute({
        email: "johndoe@example.com",
        password: "senha-errada",
      }),
    ).rejects.toBeInstanceOf(InvalidCredentialsError);
  });

  it("should not be able to authenticate with wrong email", async () => {
    const userRepository = new InMemoryUsersRepository();
    const authenticateUseCase = new AuthenticateUseCase(userRepository);

    await expect(() =>
      authenticateUseCase.execute({
        email: "email-errado@example.com",
        password: "123456",
      }),
    ).rejects.toBeInstanceOf(InvalidCredentialsError);
  });
});
