import type { FastifyReply, FastifyRequest } from "fastify";
import { z } from "zod";
import { TypeOrmUsersRepository } from "../../repositories/typeorm/users-repository";
import { RegisterUseCase } from "../../use-cases/register";
import { UserAlreadyExistsError } from "../../use-cases/errors/user-already-exists-error";

export async function register(request: FastifyRequest, reply: FastifyReply) {
  const registerBodySchema = z.object({
    name: z.string(),
    email: z.email(),
    password: z.string().min(6),
  });

  const { name, email, password } = registerBodySchema.parse(request.body);

  try {
    const usersRepository = new TypeOrmUsersRepository();
    const registerUseCase = new RegisterUseCase(usersRepository);

    await registerUseCase.execute({ name, email, password });
  } catch (err) {
    if (err instanceof UserAlreadyExistsError) {
      reply.status(409).send({ message: err.message });
    }

    return reply.status(500).send(); // TODO: refactor this return
  }

  return reply.status(201).send();
}
