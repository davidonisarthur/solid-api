import type { Gym } from "../../database/entities/gym.entity";
import type {
  CreateGymData,
  GymsRepository,
} from "../gyms-repository-interfaces";

export class InMemoryGymsRepository implements GymsRepository {
  // Público para os testes cadastrarem academias
  gyms: Gym[] = [];

  async findById(id: string) {
    return this.gyms.find((gym) => gym.id === id) ?? null;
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
