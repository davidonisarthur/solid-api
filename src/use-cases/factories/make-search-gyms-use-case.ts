import { TypeOrmGymsRepository } from "../../repositories/typeorm/gyms-repository";
import { SearchGymsUseCase } from "../search-gyms";

export function makeSearchGymsUseCase() {
  const gymsRepository = new TypeOrmGymsRepository();

  return new SearchGymsUseCase(gymsRepository);
}
