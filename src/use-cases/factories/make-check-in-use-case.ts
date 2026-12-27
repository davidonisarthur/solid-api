import { TypeOrmCheckInsRepository } from "../../repositories/typeorm/check-ins-repository";
import { TypeOrmGymsRepository } from "../../repositories/typeorm/gyms-repository";
import { CheckInUseCase } from "../checkin";

export function makeCheckInUseCase() {
  const checkInsRepository = new TypeOrmCheckInsRepository();
  const gymsRepository = new TypeOrmGymsRepository();

  return new CheckInUseCase(checkInsRepository, gymsRepository);
}
