import type { Gym } from "../../database/entities/gym.entity";
import type { GymsRepository } from "../gyms-repository-interfaces";

export class InMemoryGymsRepository implements GymsRepository {
  // Público para os testes cadastrarem academias
  gyms: Gym[] = [];

  async findById(id: string) {
    return this.gyms.find((gym) => gym.id === id) ?? null;
  }
}
