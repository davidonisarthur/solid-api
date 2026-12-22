import { hash } from "bcryptjs";
import type { FastifyReply, FastifyRequest } from "fastify";
import { z } from "zod";
import { AppDataSource } from "../../database/data-source";
import { User } from "../../database/entities/user.entity";

export async function register(request: FastifyRequest, reply: FastifyReply) {
  const registerBodySchema = z.object({
    name: z.string(),
    email: z.email(),
    password: z.string().min(6),
  });

  const { name, email, password } = registerBodySchema.parse(request.body);

  const userRepository = AppDataSource.getRepository(User);

  const userWithSameEmail = await userRepository.existsBy({ email });

  if (userWithSameEmail) {
    return reply.status(409).send({ message: "E-mail already exists." });
  }

  const passwordHash = await hash(password, 6);

  await userRepository.save({ name, email, passwordHash });

  return reply.status(201).send();
}
