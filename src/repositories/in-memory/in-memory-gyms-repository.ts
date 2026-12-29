import type { Gym } from "../../database/entities/gym.entity";
import { getDistanceInMeters } from "../../utils/get-distance-between-coordinates";
import type {
  CreateGymData,
  FindNearbyGymsData,
  GymsRepository,
} from "../gyms-repository-interfaces";

export class InMemoryGymsRepository implements GymsRepository {
  // Público para os testes cadastrarem academias
  gyms: Gym[] = [];

  async findById(id: string) {
    return this.gyms.find((gym) => gym.id === id) ?? null;
  }

  async searchMany(query: string, page: number) {
    return this.gyms
      .filter((gym) => gym.title.toLowerCase().includes(query.toLowerCase()))
      .sort((a, b) => a.title.localeCompare(b.title))
      .slice((page - 1) * 20, page * 20);
  }

  async findManyNearby({
    latitude,
    longitude,
    maxDistanceInMeters,
    page,
  }: FindNearbyGymsData) {
    return this.gyms
      .map((gym) => ({
        gym,
        distance: getDistanceInMeters(
          { latitude, longitude },
          { latitude: Number(gym.latitude), longitude: Number(gym.longitude) },
        ),
      }))
      .filter(({ distance }) => distance <= maxDistanceInMeters)
      .sort((a, b) => a.distance - b.distance)
      .slice((page - 1) * 20, page * 20)
      .map(({ gym }) => gym);
  }

  async create(data: CreateGymData) {
    const gym: Gym = {
      id: crypto.randomUUID(),
      ...data,
      checkIns: [],
    };

    this.gyms.push(gym);

    return gym;
  }
}
