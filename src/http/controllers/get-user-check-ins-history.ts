import type { FastifyReply, FastifyRequest } from "fastify";
import { z } from "zod";
import { makeGetUserCheckInsHistoryUseCase } from "../../use-cases/factories/make-get-user-check-ins-history-use-case";

export async function getUserCheckInsHistory(
  request: FastifyRequest,
  reply: FastifyReply,
) {
  // TODO: obter o userId do JWT quando a autenticação existir
  const historyParamsSchema = z.object({
    userId: z.uuid(),
  });

  const historyQuerySchema = z.object({
    page: z.coerce.number().int().min(1).default(1),
  });

  const { userId } = historyParamsSchema.parse(request.params);
  const { page } = historyQuerySchema.parse(request.query);

  const getUserCheckInsHistoryUseCase = makeGetUserCheckInsHistoryUseCase();

  const { checkIns } = await getUserCheckInsHistoryUseCase.execute({
    userId,
    page,
  });

  return reply.status(200).send({ checkIns });
}
