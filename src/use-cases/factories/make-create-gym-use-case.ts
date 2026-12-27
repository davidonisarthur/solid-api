import { TypeOrmGymsRepository } from "../../repositories/typeorm/gyms-repository";
import { CreateGymUseCase } from "../create-gym";

export function makeCreateGymUseCase() {
  const gymsRepository = new TypeOrmGymsRepository();

  return new CreateGymUseCase(gymsRepository);
}
