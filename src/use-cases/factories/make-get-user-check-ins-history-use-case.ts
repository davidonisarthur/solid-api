import { TypeOrmCheckInsRepository } from "../../repositories/typeorm/check-ins-repository";
import { GetUserCheckInsHistoryUseCase } from "../get-user-check-ins-history";

export function makeGetUserCheckInsHistoryUseCase() {
  const checkInsRepository = new TypeOrmCheckInsRepository();

  return new GetUserCheckInsHistoryUseCase(checkInsRepository);
}
