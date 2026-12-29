import type { FastifyReply, FastifyRequest } from "fastify";
import type { UserRole } from "../../database/entities/user.entity";

// Deve rodar depois de verifyJwt, que preenche request.user
export function verifyUserRole(role: UserRole) {
  return async (request: FastifyRequest, reply: FastifyReply) => {
    if (request.user.role !== role) {
      return reply.status(403).send({ message: "Forbidden." });
    }
  };
}
