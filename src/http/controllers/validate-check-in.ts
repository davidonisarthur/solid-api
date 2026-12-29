import type { FastifyReply, FastifyRequest } from "fastify";
import { z } from "zod";
import { CheckInAlreadyValidatedError } from "../../use-cases/errors/check-in-already-validated-error";
import { LateCheckInValidationError } from "../../use-cases/errors/late-check-in-validation-error";
import { ResourceNotFoundError } from "../../use-cases/errors/resource-not-found-error";
import { makeValidateCheckInUseCase } from "../../use-cases/factories/make-validate-check-in-use-case";

export async function validateCheckIn(
  request: FastifyRequest,
  reply: FastifyReply,
) {
  const validateCheckInParamsSchema = z.object({
    checkInId: z.uuid(),
  });

  const { checkInId } = validateCheckInParamsSchema.parse(request.params);

  try {
    const validateCheckInUseCase = makeValidateCheckInUseCase();

    await validateCheckInUseCase.execute({ checkInId });
  } catch (err) {
    if (err instanceof ResourceNotFoundError) {
      return reply.status(404).send({ message: err.message });
    }

    if (err instanceof CheckInAlreadyValidatedError) {
      return reply.status(409).send({ message: err.message });
    }

    if (err instanceof LateCheckInValidationError) {
      return reply.status(400).send({ message: err.message });
    }

    throw err;
  }

  return reply.status(204).send();
}
