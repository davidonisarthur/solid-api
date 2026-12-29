import { TypeOrmCheckInsRepository } from "../../repositories/typeorm/check-ins-repository";
import { ValidateCheckInUseCase } from "../validate-check-in";

export function makeValidateCheckInUseCase() {
  const checkInsRepository = new TypeOrmCheckInsRepository();

  return new ValidateCheckInUseCase(checkInsRepository);
}
