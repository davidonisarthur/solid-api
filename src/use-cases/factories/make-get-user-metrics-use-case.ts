import { TypeOrmCheckInsRepository } from "../../repositories/typeorm/check-ins-repository";
import { GetUserMetricsUseCase } from "../get-user-metrics";

export function makeGetUserMetricsUseCase() {
  const checkInsRepository = new TypeOrmCheckInsRepository();

  return new GetUserMetricsUseCase(checkInsRepository);
}
