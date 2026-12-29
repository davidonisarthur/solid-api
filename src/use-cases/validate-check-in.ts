import { differenceInMilliseconds, minutesToMilliseconds } from "date-fns";
import type { CheckIn } from "../database/entities/check-in.entity";
import type { CheckInsRepository } from "../repositories/check-ins-repository-interfaces";
import { CheckInAlreadyValidatedError } from "./errors/check-in-already-validated-error";
import { LateCheckInValidationError } from "./errors/late-check-in-validation-error";
import { ResourceNotFoundError } from "./errors/resource-not-found-error";

const MAX_MINUTES_TO_VALIDATE = 20;

interface ValidateCheckInUseCaseRequest {
  checkInId: string;
}

interface ValidateCheckInUseCaseResponse {
  checkIn: CheckIn;
}

export class ValidateCheckInUseCase {
  constructor(private checkInsRepository: CheckInsRepository) {}

  async execute({
    checkInId,
  }: ValidateCheckInUseCaseRequest): Promise<ValidateCheckInUseCaseResponse> {
    const checkIn = await this.checkInsRepository.findById(checkInId);

    if (!checkIn) throw new ResourceNotFoundError();

    if (checkIn.validatedAt) throw new CheckInAlreadyValidatedError();

    const age = differenceInMilliseconds(new Date(), checkIn.createdAt);

    if (age > minutesToMilliseconds(MAX_MINUTES_TO_VALIDATE)) {
      throw new LateCheckInValidationError();
    }

    checkIn.validatedAt = new Date();

    await this.checkInsRepository.save(checkIn);

    return {
      checkIn,
    };
  }
}
