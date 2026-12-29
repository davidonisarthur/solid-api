import type { Gym } from "../database/entities/gym.entity";
import type { GymsRepository } from "../repositories/gyms-repository-interfaces";

const MAX_DISTANCE_IN_METERS = 10_000;

interface FetchNearbyGymsUseCaseRequest {
  userLatitude: number;
  userLongitude: number;
  page: number;
}

interface FetchNearbyGymsUseCaseResponse {
  gyms: Gym[];
}

export class FetchNearbyGymsUseCase {
  constructor(private gymsRepository: GymsRepository) {}

  async execute({
    userLatitude,
    userLongitude,
    page,
  }: FetchNearbyGymsUseCaseRequest): Promise<FetchNearbyGymsUseCaseResponse> {
    const gyms = await this.gymsRepository.findManyNearby({
      latitude: userLatitude,
      longitude: userLongitude,
      maxDistanceInMeters: MAX_DISTANCE_IN_METERS,
      page,
    });

    return {
      gyms,
    };
  }
}
