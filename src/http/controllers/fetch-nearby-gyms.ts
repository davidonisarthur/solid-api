import type { FastifyReply, FastifyRequest } from "fastify";
import { z } from "zod";
import { makeFetchNearbyGymsUseCase } from "../../use-cases/factories/make-fetch-nearby-gyms-use-case";

export async function fetchNearbyGyms(
  request: FastifyRequest,
  reply: FastifyReply,
) {
  const nearbyGymsQuerySchema = z.object({
    latitude: z.coerce.number().min(-90).max(90),
    longitude: z.coerce.number().min(-180).max(180),
    page: z.coerce.number().int().min(1).default(1),
  });

  const { latitude, longitude, page } = nearbyGymsQuerySchema.parse(
    request.query,
  );

  const fetchNearbyGymsUseCase = makeFetchNearbyGymsUseCase();

  const { gyms } = await fetchNearbyGymsUseCase.execute({
    userLatitude: latitude,
    userLongitude: longitude,
    page,
  });

  return reply.status(200).send({ gyms });
}
