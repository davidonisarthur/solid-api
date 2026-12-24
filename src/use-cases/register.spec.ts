import { TypeOrmUsersRepository } from "@/repositories/typeorm/users-repository";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { AppDataSource } from "@/database/data-source";
import { RegisterUseCase } from "./register";
import { compare } from "bcryptjs";

describe("Register use-case", () => {
  beforeAll(async () => {
    await AppDataSource.initialize();
  });

  afterAll(async () => {
    await AppDataSource.destroy();
  });

  it("should hash passoword before registration", async () => {
    const userRepository = new TypeOrmUsersRepository();
    const registerUseCase = new RegisterUseCase(userRepository);
    const { user } = await registerUseCase.execute({
      name: "John Doe",
      email: "johndoe@example.com",
      password: "123456",
    });

    const isPasswordCorrectlyHashed = await compare(
      "123456",
      user.passwordHash,
    );

    expect(isPasswordCorrectlyHashed).toBe(true);
  });
});
