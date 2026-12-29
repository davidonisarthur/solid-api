import { TypeOrmGymsRepository } from "../../repositories/typeorm/gyms-repository";
import { FetchNearbyGymsUseCase } from "../fetch-nearby-gyms";

export function makeFetchNearbyGymsUseCase() {
  const gymsRepository = new TypeOrmGymsRepository();

  return new FetchNearbyGymsUseCase(gymsRepository);
}
