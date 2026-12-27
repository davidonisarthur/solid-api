import type { CheckIn } from "../database/entities/check-in.entity";
import type { CheckInsRepository } from "../repositories/check-ins-repository-interfaces";

interface GetUserCheckInsHistoryUseCaseRequest {
  userId: string;
  page: number;
}

interface GetUserCheckInsHistoryUseCaseResponse {
  checkIns: CheckIn[];
}

export class GetUserCheckInsHistoryUseCase {
  constructor(private checkInsRepository: CheckInsRepository) {}

  async execute({
    userId,
    page,
  }: GetUserCheckInsHistoryUseCaseRequest): Promise<GetUserCheckInsHistoryUseCaseResponse> {
    const checkIns = await this.checkInsRepository.findManyByUserId(
      userId,
      page,
    );

    return {
      checkIns,
    };
  }
}
