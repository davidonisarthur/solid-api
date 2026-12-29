import { FastifyInstance } from "fastify";
import { UserRole } from "../database/entities/user.entity";
import { authenticate } from "./controllers/authenticate";
import { checkIn } from "./controllers/check-in";
import { createGym } from "./controllers/create-gym";
import { fetchNearbyGyms } from "./controllers/fetch-nearby-gyms";
import { getUserCheckInsHistory } from "./controllers/get-user-check-ins-history";
import { getUserMetrics } from "./controllers/get-user-metrics";
import { register } from "./controllers/register";
import { searchGyms } from "./controllers/search-gyms";
import { validateCheckIn } from "./controllers/validate-check-in";
import { verifyJwt } from "./middlewares/verify-jwt";
import { verifyUserRole } from "./middlewares/verify-user-role";

export async function appRoutes(app: FastifyInstance) {
  app.post("/users", register);
  app.post("/sessions", authenticate);
  app.post(
    "/gyms",
    { onRequest: [verifyJwt, verifyUserRole(UserRole.ADMIN)] },
    createGym,
  );
  app.get("/gyms/nearby", { onRequest: [verifyJwt] }, fetchNearbyGyms);
  app.get("/gyms/search", { onRequest: [verifyJwt] }, searchGyms);
  app.post("/gyms/:gymId/check-ins", { onRequest: [verifyJwt] }, checkIn);
  app.get(
    "/check-ins/history",
    { onRequest: [verifyJwt] },
    getUserCheckInsHistory,
  );
  app.get("/check-ins/metrics", { onRequest: [verifyJwt] }, getUserMetrics);
  app.patch(
    "/check-ins/:checkInId/validate",
    { onRequest: [verifyJwt, verifyUserRole(UserRole.ADMIN)] },
    validateCheckIn,
  );
}
