import { FastifyInstance } from "fastify";
import { authenticate } from "./controllers/authenticate";
import { checkIn } from "./controllers/check-in";
import { createGym } from "./controllers/create-gym";
import { getUserCheckInsHistory } from "./controllers/get-user-check-ins-history";
import { register } from "./controllers/register";

export async function appRoutes(app: FastifyInstance) {
  app.post("/users", register);
  app.post("/sessions", authenticate);
  app.post("/gyms", createGym);
  app.post("/gyms/:gymId/check-ins", checkIn);
  app.get("/users/:userId/check-ins", getUserCheckInsHistory);
}
