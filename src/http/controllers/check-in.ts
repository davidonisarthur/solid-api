import type { FastifyReply, FastifyRequest } from "fastify";
import { z } from "zod";
import { MaxDistanceError } from "../../use-cases/errors/max-distance-error";
import { MaxNumberOfCheckInsError } from "../../use-cases/errors/max-number-of-check-ins-error";
import { ResourceNotFoundError } from "../../use-cases/errors/resource-not-found-error";
import { makeCheckInUseCase } from "../../use-cases/factories/make-check-in-use-case";

export async function checkIn(request: FastifyRequest, reply: FastifyReply) {
  const checkInParamsSchema = z.object({
    gymId: z.uuid(),
  });

  const checkInBodySchema = z.object({
    latitude: z.number().min(-90).max(90),
    longitude: z.number().min(-180).max(180),
  });

  const { gymId } = checkInParamsSchema.parse(request.params);
  const { latitude, longitude } = checkInBodySchema.parse(request.body);
  const userId = request.user.sub;

  try {
    const checkInUseCase = makeCheckInUseCase();

    await checkInUseCase.execute({
      gymId,
      userId,
      userLatitude: latitude,
      userLongitude: longitude,
    });
  } catch (err) {
    if (err instanceof ResourceNotFoundError) {
      return reply.status(404).send({ message: err.message });
    }

    if (err instanceof MaxNumberOfCheckInsError) {
      return reply.status(409).send({ message: err.message });
    }

    if (err instanceof MaxDistanceError) {
      return reply.status(400).send({ message: err.message });
    }

    throw err;
  }

  return reply.status(201).send();
}
