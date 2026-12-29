import "@fastify/jwt";
import type { UserRole } from "../database/entities/user.entity";

declare module "@fastify/jwt" {
  interface FastifyJWT {
    payload: { sub: string; role: UserRole };
    user: { sub: string; role: UserRole };
  }
}
